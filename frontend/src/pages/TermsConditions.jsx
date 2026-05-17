import FadeIn from '../components/FadeIn';

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="text-2xl font-black text-text-primary mb-4 tracking-tight">{title}</h2>
    <div className="text-text-secondary leading-relaxed space-y-3">{children}</div>
  </div>
);

const TermsConditions = () => {
  return (
    <div className="ui-section max-w-4xl">
      <FadeIn direction="up">
        {/* Header */}
        <div className="mb-16">
          <div className="ui-pill">Legal</div>
          <h1 className="text-5xl md:text-6xl font-black text-text-primary tracking-tight leading-tight mb-6">
            Terms &amp; Conditions
          </h1>
          <p className="text-text-secondary text-lg">
            Last updated: <span className="font-bold text-primary">January 1, 2025</span>
          </p>
          <p className="text-text-secondary leading-relaxed mt-4 max-w-2xl">
            Please read these Terms and Conditions carefully before using the MN Agency platform. By accessing or using our services, you agree to be bound by these terms.
          </p>
        </div>

        <div className="bg-white border border-gray-100 rounded-[3rem] p-8 md:p-16 shadow-sm">
          <Section title="1. Acceptance of Terms">
            <p>By accessing and using the MN Agency platform, website, and services (collectively, the "Services"), you accept and agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree to these terms, please do not use our Services.</p>
            <p>These terms apply to all visitors, users, hosts, creators, and others who access or use our Services.</p>
          </Section>

          <Section title="2. Description of Services">
            <p>MN Agency is a talent management platform that connects creators and hosts with opportunities to grow their audience, monetize their content, and develop their professional careers in the digital creator economy.</p>
            <p>Our Services include but are not limited to talent management, content strategy consulting, monetization support, event organization (meetups), and educational resources.</p>
          </Section>

          <Section title="3. User Accounts">
            <p>To access certain features of our Services, you may be required to create an account. You agree to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Provide accurate, current, and complete information during registration.</li>
              <li>Maintain and promptly update your account information.</li>
              <li>Maintain the security and confidentiality of your login credentials.</li>
              <li>Accept responsibility for all activities that occur under your account.</li>
              <li>Notify us immediately of any unauthorized use of your account.</li>
            </ul>
          </Section>

          <Section title="4. Prohibited Activities">
            <p>You agree not to engage in any of the following activities:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Using the Services for any unlawful purpose or in violation of any regulations.</li>
              <li>Posting or transmitting any content that is defamatory, obscene, or harmful.</li>
              <li>Attempting to gain unauthorized access to any part of the Services.</li>
              <li>Interfering with or disrupting the integrity or performance of the Services.</li>
              <li>Copying, reproducing, or distributing any content without prior written consent.</li>
              <li>Engaging in any form of harassment, bullying, or discrimination.</li>
            </ul>
          </Section>

          <Section title="5. Intellectual Property">
            <p>All content, features, and functionality of our Services — including but not limited to text, graphics, logos, icons, images, audio clips, and software — are the exclusive property of MN Agency and are protected by applicable intellectual property laws.</p>
            <p>You are granted a limited, non-exclusive, non-transferable license to access and use our Services for your personal, non-commercial use only.</p>
          </Section>

          <Section title="6. Payment & Fees">
            <p>Certain Services may require payment of fees. All fees are stated in the applicable service agreement and are non-refundable unless otherwise specified. MN Agency reserves the right to change its fee structure at any time with reasonable notice.</p>
          </Section>

          <Section title="7. Termination">
            <p>MN Agency reserves the right to terminate or suspend your account and access to the Services at our sole discretion, without notice, for conduct that we believe violates these Terms or is harmful to other users, us, third parties, or for any other reason.</p>
          </Section>

          <Section title="8. Disclaimer of Warranties">
            <p>The Services are provided on an "as is" and "as available" basis without any warranties of any kind, either express or implied. MN Agency does not warrant that the Services will be uninterrupted, secure, or error-free.</p>
          </Section>

          <Section title="9. Limitation of Liability">
            <p>To the fullest extent permitted by law, MN Agency shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the Services.</p>
          </Section>

          <Section title="10. Changes to Terms">
            <p>MN Agency reserves the right to modify these Terms at any time. We will provide notice of significant changes by updating the "Last Updated" date. Your continued use of the Services after changes constitutes your acceptance of the new Terms.</p>
          </Section>

          <Section title="11. Contact Us">
            <p>If you have any questions about these Terms and Conditions, please contact us:</p>
            <ul className="list-none space-y-2 ml-4">
              <li>📧 <span className="font-bold">Email:</span> legal@mnagency.cv</li>
              <li>🌐 <span className="font-bold">Website:</span> www.mnagency.cv</li>
            </ul>
          </Section>
        </div>
      </FadeIn>
    </div>
  );
};

export default TermsConditions;
