import { Target, Users, Briefcase, Award } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-black mb-6">About interlink</h1>
        <p className="text-gray-600 text-xl max-w-3xl mx-auto">
          We're on a mission to bridge the gap between talented students and companies 
          seeking fresh perspectives and innovative thinking.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div className="bg-gray-50 rounded-2xl p-8">
          <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mb-6">
            <Target className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-black mb-4">Our Mission</h2>
          <p className="text-gray-600">
            To empower students with access to meaningful internship opportunities and 
            help companies discover exceptional talent. We believe in creating connections 
            that lead to successful careers and thriving organizations.
          </p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8">
          <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-6">
            <Award className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-black mb-4">Our Vision</h2>
          <p className="text-gray-600">
            To become the leading platform for student-company connections, recognized 
            for our commitment to quality, transparency, and mutual success. We envision 
            a future where every student finds their perfect opportunity.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="text-black text-center mb-12">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-black mb-3">Student-Focused</h3>
            <p className="text-gray-600">
              We put students first, ensuring they have access to quality opportunities 
              and support throughout their journey.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-black mb-3">Quality Over Quantity</h3>
            <p className="text-gray-600">
              We carefully vet companies and opportunities to ensure students have access 
              to meaningful experiences.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-black mb-3">Transparency</h3>
            <p className="text-gray-600">
              We believe in clear communication and honest relationships between students 
              and companies.
            </p>
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-12">
        <h2 className="text-black mb-6">Our Story</h2>
        <div className="space-y-4 text-gray-600">
          <p>
            interlink was founded in 2025 by a group of former students who experienced 
            firsthand the challenges of finding quality internship opportunities. We noticed 
            that talented students often struggled to connect with companies, while companies 
            missed out on exceptional candidates.
          </p>
          <p>
            We built interlink to solve this problem. Our platform makes it easy for students 
            to discover opportunities that match their skills and interests, while giving 
            companies direct access to a diverse pool of motivated candidates.
          </p>
          <p>
            Today, we're proud to serve thousands of students and hundreds of companies, 
            facilitating connections that lead to successful careers and innovative organizations. 
            Our commitment to quality and transparency has made us a trusted partner in the 
            internship ecosystem.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="mt-16">
        <h2 className="text-black text-center mb-12">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { name: 'George Wangaruro', role: 'CEO & Founder', initial: 'GW' },
            { name: 'Hesbon Nyakundi', role: 'Chairman', initial: 'HN' },
            { name: 'Shem Kiprono', role: 'Head of Partnerships', initial: 'SK' },
            { name: 'Caleb Lagat', role: 'Head of Student Success', initial: 'CL' }
          ].map((member) => (
            <div key={member.name} className="text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 text-xl mx-auto mb-4">
                {member.initial}
              </div>
              <h3 className="text-black mb-1">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
