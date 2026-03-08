import * as functions from "firebase-functions/v1";
import * as admin from "firebase-admin";
import cors from "cors";

admin.initializeApp();
const db = admin.firestore();
const corsHandler = cors({ origin: true });

/* ======  auto-create user doc  ====== */
export const onUserCreate = functions.auth
  .user()
  .onCreate(async (user: admin.auth.UserRecord) => {
    await db.collection("users").doc(user.uid).set({
      email: user.email,
      role: "student",
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    console.log(`✅ Firestore user doc created for ${user.email}`);
  });

/* ======  create internship  ====== */
export const createInternship = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    if (req.method !== "POST") { res.status(405).send("Method Not Allowed"); return; }
    const { title, description, companyId, duration, location } = req.body;
    if (!title || !companyId) { res.status(400).send("Missing fields"); return; }
    const doc = await db.collection("internships").add({
      title, description, companyId, duration, location,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    res.status(201).json({ id: doc.id });
  });
});

/* ======  apply to internship  ====== */
export const applyInternship = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    if (req.method !== "POST") { res.status(405).send("Method Not Allowed"); return; }
    const { internshipId, studentId, cvUrl } = req.body;
    if (!internshipId || !studentId) { res.status(400).send("Missing fields"); return; }
    const dup = await db.collection("applications")
      .where("internshipId", "==", internshipId)
      .where("studentId", "==", studentId)
      .get();
    if (!dup.empty) { res.status(409).send("Already applied"); return; }
    await db.collection("applications").add({
      internshipId, studentId, cvUrl: cvUrl || "",
      status: "pending",
      appliedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    res.status(201).json({ message: "Applied" });
  });
});