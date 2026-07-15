import { useState, type FormEvent } from "react";
import { Mail, MapPin, Send, Sparkles } from "lucide-react";
import Title from "../ux/Title";
import AnimatedContent from "../ux/AnimatedContent";
import { useNavigation } from "../../hooks/NavigationContext";
import { useLanguage } from "../../hooks/LanguageContext";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const { getSectionKey } = useNavigation();
  const { t } = useLanguage();
  const animKey = getSectionKey("Contact");

  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  const contactEmail = t("contact.email");

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) next.name = t("contact.nameError");
    if (!EMAIL_REGEX.test(values.email.trim())) next.email = t("contact.emailError");
    if (values.message.trim().length < 10) next.message = t("contact.messageError");
    return next;
  };

  const handleChange = (
    field: keyof typeof values,
    value: string
  ): void => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSent(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`Portfolio — ${values.name.trim()}`);
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const details = [
    {
      id: "email",
      icon: <Mail size={20} aria-hidden="true" />,
      label: t("contact.emailLabel"),
      value: contactEmail,
      href: `mailto:${contactEmail}`,
    },
    {
      id: "location",
      icon: <MapPin size={20} aria-hidden="true" />,
      label: t("contact.locationLabel"),
      value: t("contact.location"),
    },
    {
      id: "availability",
      icon: <Sparkles size={20} aria-hidden="true" />,
      label: t("contact.availabilityLabel"),
      value: t("contact.availability"),
    },
  ];

  return (
    <section className="section-band" id="Contact">
      <div className="section-shell">
        <AnimatedContent
          key={`contact-header-${animKey}`}
          distance={60}
          direction="vertical"
          reverse={false}
          duration={1.2}
          ease="power3.out"
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.1}
          delay={0}
        >
          <Title title={t("contact.title")} />
          <p className="section-intro">{t("contact.description")}</p>
        </AnimatedContent>

        <div className="contact-grid">
          <AnimatedContent
            key={`contact-aside-${animKey}`}
            distance={60}
            direction="horizontal"
            reverse={false}
            duration={1.2}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            scale={1}
            threshold={0.1}
            delay={0.2}
          >
            <div className="contact-aside">
              {details.map((detail) =>
                detail.href ? (
                  <a key={detail.id} href={detail.href} className="contact-detail">
                    <span className="contact-icon">{detail.icon}</span>
                    <span>
                      <strong>{detail.label}</strong>
                      <span>{detail.value}</span>
                    </span>
                  </a>
                ) : (
                  <div key={detail.id} className="contact-detail">
                    <span className="contact-icon">{detail.icon}</span>
                    <span>
                      <strong>{detail.label}</strong>
                      <span>{detail.value}</span>
                    </span>
                  </div>
                )
              )}
            </div>
          </AnimatedContent>

          <AnimatedContent
            key={`contact-form-${animKey}`}
            distance={60}
            direction="horizontal"
            reverse={true}
            duration={1.2}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            scale={1}
            threshold={0.1}
            delay={0.3}
          >
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="contact-name">{t("contact.nameLabel")}</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={t("contact.namePlaceholder")}
                  value={values.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "error-name" : undefined}
                />
                {errors.name && (
                  <span className="field-error" id="error-name" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="contact-email">{t("contact.emailFieldLabel")}</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={t("contact.emailPlaceholder")}
                  value={values.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "error-email" : undefined}
                />
                {errors.email && (
                  <span className="field-error" id="error-email" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="contact-message">{t("contact.messageLabel")}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder={t("contact.messagePlaceholder")}
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "error-message" : undefined}
                />
                {errors.message && (
                  <span className="field-error" id="error-message" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="btn portfolio-button button-primary">
                {t("contact.send")}
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>

              {sent && (
                <p className="form-status" role="status">
                  {t("contact.success")}
                </p>
              )}
            </form>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
};

export default Contact;
