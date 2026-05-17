import FadeIn from '../components/FadeIn';

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="text-2xl font-black text-text-primary mb-4 tracking-tight">{title}</h2>
    <div className="text-text-secondary leading-relaxed space-y-3">{children}</div>
  </div>
);

const PrivacyPolicy = () => {
  return (
    <div className="ui-section max-w-4xl">
      <FadeIn direction="up">
        {/* Header */}
        <div className="mb-16">
          <div className="ui-pill">Legal</div>
          <h1 className="text-5xl md:text-6xl font-black text-text-primary tracking-tight leading-tight mb-6">
            Privacy Policy
          </h1>
          <p className="text-text-secondary text-lg">
            Last updated: <span className="font-bold text-primary">January 1, 2025</span>
          </p>
          <p className="text-text-secondary leading-relaxed mt-4 max-w-2xl">
            Your privacy is critically important to us. This Privacy Policy explains how MN Agency collects, uses, and protects your personal information when you use our Services.
          </p>
        </div>

        <div className="bg-white border border-gray-100 rounded-[3rem] p-8 md:p-16 shadow-sm">
          <Section title="1. Information We Collect">
            <p>We collect information you provide directly to us, including:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><span className="font-bold">Account Information:</span> Name, email address, password, and profile details when you register.</li>
              <li><span className="font-bold">Contact Information:</span> Information you provide when filling out contact forms or applying for positions.</li>
              <li><span className="font-bold">Usage Data:</span> Pages visited, time spent, and interactions with our platform.</li>
              <li><span className="font-bold">Device Information:</span> IP address, browser type, and operating system.</li>
            </ul>
          </Section>

          <Section title="2. How We Use Your Information">
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Provide, maintain, and improve our Services.</li>
              <li>Process transactions and send related information.</li>
              <li>Send promotional communications (with your consent).</li>
              <li>Respond to comments, questions, and requests.</li>
              <li>Monitor and analyze usage patterns to improve user experience.</li>
              <li>Detect and prevent fraudulent transactions and abuse.</li>
            </ul>
          </Section>

          <Section title="3. Information Sharing">
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>With your explicit consent.</li>
              <li>With service providers who assist in our operations (under strict confidentiality agreements).</li>
              <li>To comply with legal obligations or protect our rights.</li>
              <li>In connection with a business merger or acquisition.</li>
            </ul>
          </Section>

          <Section title="4. Data Security">
            <p>We implement industry-standard security measures to protect your personal information, including SSL encryption, secure database storage, and regular security audits. However, no method of transmission over the internet is 100% secure.</p>
          </Section>

          <Section title="5. Cookies">
            <p>We use cookies and similar tracking technologies to track activity on our Services and hold certain information. You can instruct your browser to refuse all cookies, but this may prevent you from using some features of our Services.</p>
          </Section>

          <Section title="6. Your Rights">
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Access the personal information we hold about you.</li>
              <li>Correct inaccurate or incomplete information.</li>
              <li>Request deletion of your personal data.</li>
              <li>Opt-out of marketing communications at any time.</li>
              <li>Data portability where technically feasible.</li>
            </ul>
          </Section>

          <Section title="7. Third-Party Links">
            <p>Our Services may contain links to third-party websites. We are not responsible for the privacy practices of these sites. We encourage you to review the privacy policies of any third-party sites you visit.</p>
          </Section>

          <Section title="8. Children's Privacy">
            <p>Our Services are not directed to individuals under the age of 13. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.</p>
          </Section>

          <Section title="9. Changes to This Policy">
            <p>We may update this Privacy Policy periodically. We will notify you of significant changes by posting the new policy on this page and updating the "Last Updated" date.</p>
          </Section>

          <Section title="10. Contact Us">
            <p>If you have questions about this Privacy Policy, please contact our Data Protection team:</p>
            <ul className="list-none space-y-2 ml-4">
              <li>📧 <span className="font-bold">Email:</span> privacy@mnagency.cv</li>
              <li>🌐 <span className="font-bold">Website:</span> www.mnagency.cv</li>
            </ul>
          </Section>
        </div>
      </FadeIn>
    </div>
  );
};

export default PrivacyPolicy;
