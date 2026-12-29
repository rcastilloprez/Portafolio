import { useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
  Trash2,
  Zap,
} from 'lucide-react';
import { profile } from '../../data/profile';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';

interface ContactProps {
  onOpenCv: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() || '';

const CONTACT_ENDPOINT = WEB3FORMS_KEY
  ? 'https://api.web3forms.com/submit'
  : (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() ||
    `https://formsubmit.co/ajax/${profile.email}`;

const REQUEST_TIMEOUT_MS = 15000;

interface QuickTemplate {
  id: string;
  label: string;
  subject: string;
  message: string;
}

const QUICK_TEMPLATES: QuickTemplate[] = [
  {
    id: 'oportunidad',
    label: 'Oportunidad laboral',
    subject: 'Oportunidad laboral en desarrollo de software',
    message:
      'Hola Roberto, revisé tu portafolio y nos gustaría compartirte una oportunidad en nuestro equipo de tecnología. Quedo atento para contarte más sobre el rol y tu disponibilidad.',
  },
  {
    id: 'entrevista',
    label: 'Entrevista técnica',
    subject: 'Invitación a entrevista técnica',
    message:
      'Hola Roberto, nos interesó tu perfil y tu proyecto A&C Soluciones. ¿Qué disponibilidad tendrías esta semana para agendar una breve entrevista?',
  },
  {
    id: 'proyecto',
    label: 'Proyecto o colaboración',
    subject: 'Consulta sobre proyecto o colaboración',
    message:
      'Hola Roberto, me gustaría conversar contigo sobre un proyecto tecnológico en el que podrías colaborar. Si te interesa, cuéntame cuándo podemos hablar.',
  },
];

export function Contact({ onOpenCv }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'sent' | 'activation' | 'timeout' | 'error'
  >('idle');
  const [fallbackMailto, setFallbackMailto] = useState<string>(`mailto:${profile.email}`);

  // Uncontrolled form refs: typing never triggers React re-renders
  const formRef = useRef<HTMLFormElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const subject = String(formData.get('subject') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const honey = String(formData.get('_honey') ?? '').trim();

    const validationErrors: FormErrors = {};
    if (name.length < 2) {
      validationErrors.name = 'Ingresa tu nombre o el de tu empresa.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      validationErrors.email = 'Ingresa un correo electrónico válido.';
    }
    if (subject.length < 3) {
      validationErrors.subject = 'Indica un asunto breve para el mensaje.';
    }
    if (message.length < 10) {
      validationErrors.message = 'Escribe un mensaje de al menos 10 caracteres.';
    }

    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Silent reject if bot filled hidden honeypot field
    if (honey.length > 0) {
      setStatus('sent');
      return;
    }

    const isWeb3Forms = Boolean(WEB3FORMS_KEY);
    const isFormSubmit = !isWeb3Forms && CONTACT_ENDPOINT.includes('formsubmit.co');
    const payload = isWeb3Forms
      ? {
          access_key: WEB3FORMS_KEY,
          from_name: name,
          name,
          email,
          replyto: email,
          subject: `[Portafolio] ${subject}`,
          message,
          botcheck: '',
        }
      : isFormSubmit
        ? {
            Nombre: name,
            Correo: email,
            Asunto: subject,
            Mensaje: message,
            _replyto: email,
            _subject: `[Portafolio] ${subject}`,
            _template: 'table',
            _captcha: 'false',
            _honey: honey,
          }
        : { name, email, subject, message };

    const mailtoBody = `Nombre/Empresa: ${name}\nCorreo: ${email}\n\n${message}`;
    setFallbackMailto(
      `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`
    );

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      setStatus('submitting');
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error('Error al enviar');
      }

      if (data && (data.success === false || data.success === 'false')) {
        const msg = String(data.message ?? '');
        if (/activat/i.test(msg)) {
          setStatus('activation');
          return;
        }
        throw new Error(msg || 'No se pudo completar el envío');
      }

      setStatus('sent');
      setActiveTemplateId(null);
      setErrors({});
      formRef.current?.reset();
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setStatus('timeout');
      } else {
        setStatus('error');
      }
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const applyTemplate = (tpl: QuickTemplate) => {
    setActiveTemplateId(tpl.id);
    setStatus('idle');
    if (subjectRef.current) subjectRef.current.value = tpl.subject;
    if (messageRef.current) messageRef.current.value = tpl.message;
    setErrors((prev) =>
      prev.subject || prev.message
        ? { ...prev, subject: undefined, message: undefined }
        : prev
    );
  };

  const clearTemplate = () => {
    setActiveTemplateId(null);
    setStatus('idle');
    if (subjectRef.current) subjectRef.current.value = '';
    if (messageRef.current) messageRef.current.value = '';
    setErrors((prev) =>
      prev.subject || prev.message
        ? { ...prev, subject: undefined, message: undefined }
        : prev
    );
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="py-20 sm:py-24 bg-[var(--bg-canvas)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <MotionReveal>
          <SectionHeader
            index="06"
            eyebrow="Contacto y CV"
            title="Hablemos"
            titleId="contacto-title"
          />
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct channels + CV Box */}
          <MotionReveal className="lg:col-span-5 space-y-5">
            {/* Email card with one-click copy */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="p-2 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Correo electrónico
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors break-all"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar dirección de correo"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--teal)]" />
                      <span className="text-[var(--teal)]">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{profile.location}</span>
              </div>
            </div>

            {/* Social profiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex items-center justify-between hover:border-[var(--accent)] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                    <Github className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">GitHub</p>
                    <p className="font-mono text-xs text-[var(--text-muted)]">@rcastilloprez</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
              </a>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex items-center justify-between hover:border-[var(--accent)] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                    <Linkedin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">LinkedIn</p>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      /in/roberto-carlos-cast
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
              </a>
            </div>

            {/* Dedicated CV card */}
            <div
              id="cv"
              className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-5 space-y-3"
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[var(--accent)]" />
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  Hoja de vida (CV en PDF)
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Visualiza el resumen estructurado de mi perfil directamente en el navegador o
                descarga el documento en formato PDF listo para reclutadores.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--accent-solid)] text-white hover:bg-[var(--accent-solid-hover)] transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Visualizar CV</span>
                </button>
                <a
                  href={profile.links.cvPdf}
                  download="HV_Roberto_Carlos_Castillo_Perez.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Descargar PDF</span>
                </a>
              </div>
            </div>
          </MotionReveal>

          {/* Contact Form (uncontrolled inputs: zero re-renders while typing) */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5"
            >
              {/* Hidden honeypot anti-spam trap */}
              <input
                type="text"
                name="_honey"
                defaultValue=""
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  Enviar un mensaje directo
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
                  Envía tu mensaje directamente desde aquí sin abrir tu correo. Recibiré tus datos
                  y te responderé a tu dirección.
                </p>
              </div>

              {/* Subtle quick-fill template chips */}
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <Zap className="w-3 h-3 text-[var(--accent)]" />
                  <span>Plantillas rápidas (opcional)</span>
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {QUICK_TEMPLATES.map((tpl) => {
                    const selected = activeTemplateId === tpl.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => applyTemplate(tpl)}
                        aria-pressed={selected}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {tpl.label}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={clearTemplate}
                    aria-label="Borrar plantilla y limpiar asunto y mensaje"
                    title="Limpiar asunto y mensaje"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                  >
                    Nombre o empresa
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    defaultValue=""
                    placeholder="Ej. Ana Gómez · Equipo de Selección"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent)] focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    defaultValue=""
                    placeholder="nombre@empresa.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent)] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                >
                  Asunto
                </label>
                <input
                  ref={subjectRef}
                  id="contact-subject"
                  name="subject"
                  type="text"
                  defaultValue=""
                  placeholder="Ej. Oportunidad junior en desarrollo de software"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                >
                  Mensaje
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={5}
                  defaultValue=""
                  placeholder="Cuéntame sobre la vacante, el equipo o el proyecto..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent)] focus:outline-none transition-colors resize-y"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'sent' && (
                <div
                  role="status"
                  className="p-3.5 rounded-lg border border-[var(--teal-border)] bg-[var(--teal-soft)] text-xs sm:text-sm text-[var(--teal)]"
                >
                  ¡Mensaje enviado correctamente! Gracias por escribir, responderé directamente a
                  tu correo lo antes posible.
                </div>
              )}

              {status === 'activation' && (
                <div
                  role="status"
                  className="p-3.5 rounded-lg border border-[var(--amber-border)] bg-[var(--amber-soft)] text-xs sm:text-sm text-[var(--amber)]"
                >
                  Formulario pendiente de activación única: revisa la bandeja de{' '}
                  <span className="font-mono font-medium">{profile.email}</span> y confirma el
                  correo de FormSubmit para habilitar los envíos directos.
                </div>
              )}

              {(status === 'error' || status === 'timeout') && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/30 text-xs sm:text-sm text-red-700 dark:text-red-300 space-y-2"
                >
                  <p>
                    {status === 'timeout'
                      ? 'El servicio de correo está tardando más de lo normal en responder.'
                      : 'No fue posible enviar el mensaje en este momento.'}{' '}
                    Puedes enviarlo al instante desde tu correo sin perder lo que escribiste:
                  </p>
                  <a
                    href={fallbackMailto}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold underline hover:opacity-80"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Abrir correo hacia {profile.email}</span>
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[var(--text-muted)]">
                  Tu correo se usará únicamente para responderte.
                </span>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-solid)] text-white hover:bg-[var(--accent-solid-hover)] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {status === 'submitting' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{status === 'submitting' ? 'Enviando...' : 'Enviar mensaje'}</span>
                </button>
              </div>
            </form>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
