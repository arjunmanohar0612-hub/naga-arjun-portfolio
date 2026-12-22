import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import discoveredCertificates from 'virtual:public-certificates';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES_DATA,
  INITIAL_CERTIFICATES,
} from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import {
  AwardIcon,
  CloseIcon,
  ExternalLinkIcon,
  EyeIcon,
  FileTextIcon,
  PlusIcon,
  TrashIcon,
  UploadIcon,
} from './Icons';
import './Certificates.css';

const STORAGE_KEY = 'naga_arjun_certificates_v1';
const MAX_PERSISTABLE_BYTES = 1_500_000;

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
  },
};

function readPersistedCertificates() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

function isPointerOutsideDialog(event, dialog) {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

const INITIAL_FORM = {
  title: '',
  issuer: '',
  date: '',
  category: 'Cybersecurity',
  description: '',
  verificationUrl: '',
};

export function Certificates() {
  const formId = useId();
  const [uploadedCerts, setUploadedCerts] = useState(readPersistedCertificates);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [selectedFile, setSelectedFile] = useState(null);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const previewDialogRef = useRef(null);
  const uploadDialogRef = useRef(null);
  const fileInputRef = useRef(null);
  const objectUrlsRef = useRef([]);
  const previewBackdropPressRef = useRef(false);
  const uploadBackdropPressRef = useRef(false);

  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const allCertificates = useMemo(() => {
    const manualByUrl = new Map(
      INITIAL_CERTIFICATES.map((cert) => [decodeURIComponent(cert.fileUrl), cert])
    );

    const mergedDiscovered = discoveredCertificates.map((fileItem) => {
      const override = manualByUrl.get(decodeURIComponent(fileItem.fileUrl));
      return {
        category: 'Other Achievements',
        issuer: 'Certificate Archive',
        date: '',
        description: '',
        ...fileItem,
        ...override,
      };
    });

    const discoveredUrls = new Set(
      discoveredCertificates.map((item) => decodeURIComponent(item.fileUrl))
    );
    const manualOnly = INITIAL_CERTIFICATES.filter(
      (cert) => !discoveredUrls.has(decodeURIComponent(cert.fileUrl))
    );

    return [...manualOnly, ...mergedDiscovered, ...uploadedCerts];
  }, [uploadedCerts]);

  const categoryCounts = useMemo(() => {
    const counts = { All: allCertificates.length };
    for (const category of CERTIFICATE_CATEGORIES) {
      if (category !== 'All') {
        counts[category] = allCertificates.filter(
          (cert) => cert.category === category
        ).length;
      }
    }
    return counts;
  }, [allCertificates]);

  const filteredCertificates = useMemo(() => {
    if (activeCategory === 'All') return allCertificates;
    return allCertificates.filter((cert) => cert.category === activeCategory);
  }, [allCertificates, activeCategory]);

  const persistCertificates = (nextUploaded) => {
    try {
      const persistable = nextUploaded.filter((item) => !item.sessionOnly);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    } catch {
      // Skip persistence silently if browser storage quota is exceeded
    }
  };

  const openPreviewModal = (cert) => {
    setSelectedCert(cert);
    const dialog = previewDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closePreviewModal = () => {
    const dialog = previewDialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setSelectedCert(null);
  };

  const openUploadModal = () => {
    setFormError('');
    const dialog = uploadDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeUploadModal = () => {
    const dialog = uploadDialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setFormState(INITIAL_FORM);
    setSelectedFile(null);
    setFormError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      setSelectedFile(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const isPdf = file.type === 'application/pdf' || lowerName.endsWith('.pdf');
    const isImage =
      file.type === 'image/jpeg' ||
      file.type === 'image/png' ||
      lowerName.endsWith('.jpg') ||
      lowerName.endsWith('.jpeg') ||
      lowerName.endsWith('.png');

    if (!isPdf && !isImage) {
      setFormError('Please select a JPG, PNG, or PDF certificate file.');
      setSelectedFile(null);
      event.target.value = '';
      return;
    }

    setFormError('');
    setSelectedFile({
      file,
      fileType: isPdf ? 'pdf' : 'image',
      name: file.name,
    });
  };

  const handleUploadSubmit = async (event) => {
    event.preventDefault();
    if (!selectedFile) {
      setFormError('Please attach a JPG, PNG, or PDF certificate file.');
      return;
    }

    const title = formState.title.trim();
    const issuer = formState.issuer.trim();
    const date = formState.date.trim();
    const description = formState.description.trim();
    const verificationUrl = formState.verificationUrl.trim();

    if (!title || !issuer || !date || !description) {
      setFormError('Please complete all required certificate fields.');
      return;
    }

    if (verificationUrl) {
      try {
        const parsedUrl = new URL(verificationUrl);
        if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
          setFormError('Verification link must start with https:// or http://.');
          return;
        }
      } catch {
        setFormError('Please enter a valid external verification URL.');
        return;
      }
    }

    setIsSubmitting(true);
    setFormError('');

    try {
      const canPersist = selectedFile.file.size <= MAX_PERSISTABLE_BYTES;
      let fileUrl = '';
      let sessionOnly = false;

      if (canPersist) {
        fileUrl = await readFileAsDataUrl(selectedFile.file);
      } else {
        fileUrl = URL.createObjectURL(selectedFile.file);
        objectUrlsRef.current.push(fileUrl);
        sessionOnly = true;
      }

      const newCert = {
        id: `local-${Date.now()}`,
        title,
        issuer,
        date,
        category: formState.category,
        description,
        fileUrl,
        fileType: selectedFile.fileType,
        fileName: selectedFile.name,
        verificationUrl,
        isLocal: true,
        sessionOnly,
      };

      const nextUploaded = [newCert, ...uploadedCerts];
      setUploadedCerts(nextUploaded);
      persistCertificates(nextUploaded);
      setActiveCategory('All');
      closeUploadModal();
    } catch {
      setFormError('Could not process the selected file. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemoveCertificate = (certId) => {
    const target = uploadedCerts.find((item) => item.id === certId);
    if (target?.sessionOnly && target.fileUrl) {
      URL.revokeObjectURL(target.fileUrl);
    }
    const nextUploaded = uploadedCerts.filter((item) => item.id !== certId);
    setUploadedCerts(nextUploaded);
    persistCertificates(nextUploaded);
    if (selectedCert?.id === certId) {
      closePreviewModal();
    }
  };

  return (
    <section
      id="certificates"
      className="section-shell"
      aria-labelledby="certificates-heading"
      tabIndex={-1}
    >
      <div className="container">
        <div className="certs-header-row">
          <div className="certs-header-copy">
            <SectionHeader
              tag={CERTIFICATES_DATA.tag}
              heading={CERTIFICATES_DATA.heading}
              headingId="certificates-heading"
            />
            <motion.div
              className="certs-subtitles"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="certs-subheading">{CERTIFICATES_DATA.subheading}</p>
              <p className="certs-subtitle">{CERTIFICATES_DATA.subtitle}</p>
            </motion.div>
          </div>

          <div className="certs-header-actions">
            <button
              type="button"
              className="btn btn-ghost certs-add-btn"
              onClick={openUploadModal}
            >
              <PlusIcon />
              <span>Add Certificate</span>
            </button>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div
          className="certs-filter-bar"
          role="group"
          aria-label="Filter certificates by category"
        >
          {CERTIFICATE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count = categoryCounts[category] ?? 0;
            return (
              <button
                key={category}
                type="button"
                className={`certs-filter-btn ${
                  isActive ? 'certs-filter-btn--active' : ''
                }`}
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
              >
                <span>{category}</span>
                <span className="certs-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid or Empty States */}
        {allCertificates.length === 0 ? (
          <motion.div
            className="certs-empty-state"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="certs-empty-icon" aria-hidden="true">
              <AwardIcon />
            </div>
            <div className="certs-empty-copy">
              <span className="mono-label">ARCHIVE // 00 CREDENTIALS</span>
              <h3 className="certs-empty-title">
                No certificates have been uploaded yet.
              </h3>
              <p className="certs-empty-desc">
                Verified certifications, workshops, hackathons, and technical
                milestones will appear here as they are earned. Supports JPG,
                PNG, and PDF files with optional verification links.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={openUploadModal}
            >
              <UploadIcon />
              <span>Upload Certificate</span>
            </button>
          </motion.div>
        ) : filteredCertificates.length === 0 ? (
          <div className="certs-empty-state certs-empty-state--compact">
            <div className="certs-empty-icon" aria-hidden="true">
              <AwardIcon />
            </div>
            <div className="certs-empty-copy">
              <h3 className="certs-empty-title">
                No certificates in {activeCategory} yet.
              </h3>
              <p className="certs-empty-desc">
                Switch categories or add a certificate under {activeCategory}.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setActiveCategory('All')}
            >
              <span>Show All Categories</span>
            </button>
          </div>
        ) : (
          <motion.ul
            key={activeCategory}
            className="certs-grid"
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {filteredCertificates.map((cert) => (
              <motion.li
                key={cert.id}
                className="cert-card-item"
                variants={cardVariants}
              >
                <article className="cert-card">
                  <div className="cert-preview-frame">
                    {cert.fileType === 'pdf' && !cert.previewImage ? (
                      <div className="cert-pdf-thumb">
                        <iframe
                          src={`${cert.fileUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                          title={`${cert.title} PDF preview`}
                          className="cert-pdf-iframe"
                          tabIndex={-1}
                        />
                        <div className="cert-pdf-overlay">
                          <span className="cert-format-badge">PDF</span>
                          <FileTextIcon className="cert-pdf-glyph" />
                        </div>
                      </div>
                    ) : (
                      <>
                        <img
                          src={cert.previewImage || cert.fileUrl}
                          alt={`${cert.title} certificate issued by ${cert.issuer}`}
                          className="cert-thumb-img"
                          loading="lazy"
                        />
                        {cert.fileType === 'pdf' && (
                          <span className="cert-format-badge">PDF</span>
                        )}
                      </>
                    )}

                    {cert.fileType === 'pdf' ? (
                      <a
                        href={cert.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-preview-hit"
                        aria-label={`Open ${cert.title} PDF in a new browser tab`}
                      />
                    ) : (
                      <button
                        type="button"
                        className="cert-preview-hit"
                        onClick={() => openPreviewModal(cert)}
                        aria-label={`Open large preview of ${cert.title}`}
                      />
                    )}
                    <span className="cert-category-pill">{cert.category}</span>
                  </div>

                  <div className="cert-card-content">
                    <div className="cert-meta-row">
                      <span className="cert-issuer">
                        <AwardIcon className="cert-mini-icon" />
                        <span>{cert.issuer}</span>
                      </span>
                      {cert.date && <span className="cert-date">{cert.date}</span>}
                    </div>

                    <h3 className="cert-title">{cert.title}</h3>
                    {cert.description && (
                      <p className="cert-desc">{cert.description}</p>
                    )}

                    <div className="cert-card-actions">
                      {cert.fileType === 'pdf' ? (
                        <a
                          href={cert.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost cert-view-btn"
                        >
                          <ExternalLinkIcon />
                          <span>View Certificate</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-ghost cert-view-btn"
                          onClick={() => openPreviewModal(cert)}
                        >
                          <EyeIcon />
                          <span>View Certificate</span>
                        </button>
                      )}

                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cert-verify-link"
                          aria-label={`Verify ${cert.title} externally`}
                        >
                          <span>Verify</span>
                          <ExternalLinkIcon />
                        </a>
                      )}

                      {cert.isLocal && (
                        <button
                          type="button"
                          className="cert-remove-btn"
                          onClick={() => handleRemoveCertificate(cert.id)}
                          aria-label={`Remove ${cert.title}`}
                        >
                          <TrashIcon />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>

      {/* Larger Certificate Preview Modal */}
      <dialog
        ref={previewDialogRef}
        className="cert-modal cert-preview-modal"
        aria-labelledby="cert-preview-title"
        {...{ closedby: 'any' }}
        onCancel={closePreviewModal}
        onPointerDown={(e) => {
          previewBackdropPressRef.current = isPointerOutsideDialog(
            e,
            e.currentTarget
          );
        }}
        onPointerUp={(e) => {
          if (
            previewBackdropPressRef.current &&
            isPointerOutsideDialog(e, e.currentTarget)
          ) {
            closePreviewModal();
          }
          previewBackdropPressRef.current = false;
        }}
      >
        {selectedCert && (
          <div className="cert-modal-shell">
            <header className="cert-modal-header">
              <div className="cert-modal-heading-group">
                <span className="mono-label">
                  {selectedCert.category} // {selectedCert.date}
                </span>
                <h1 id="cert-preview-title" className="cert-modal-title">
                  {selectedCert.title}
                </h1>
                <p className="cert-modal-issuer">{selectedCert.issuer}</p>
              </div>
              <button
                type="button"
                className="cert-modal-close"
                aria-label="Close certificate preview"
                autoFocus
                onClick={closePreviewModal}
              >
                <CloseIcon />
              </button>
            </header>

            <div className="cert-modal-viewer">
              {selectedCert.fileType === 'pdf' ? (
                <iframe
                  src={selectedCert.fileUrl}
                  title={`${selectedCert.title} full PDF`}
                  className="cert-modal-pdf"
                />
              ) : (
                <img
                  src={selectedCert.fileUrl}
                  alt={`${selectedCert.title} certificate issued by ${selectedCert.issuer}`}
                  className="cert-modal-img"
                />
              )}
            </div>

            <footer className="cert-modal-footer">
              <p className="cert-modal-desc">{selectedCert.description}</p>
              <div className="cert-modal-links">
                {selectedCert.fileType === 'pdf' && (
                  <a
                    href={selectedCert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    <FileTextIcon />
                    <span>Open PDF</span>
                  </a>
                )}
                {selectedCert.verificationUrl && (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>Verify Credential</span>
                    <ExternalLinkIcon />
                  </a>
                )}
              </div>
            </footer>
          </div>
        )}
      </dialog>

      {/* Add Certificate Modal */}
      <dialog
        ref={uploadDialogRef}
        className="cert-modal cert-upload-modal"
        aria-labelledby="cert-upload-title"
        {...{ closedby: 'any' }}
        onCancel={closeUploadModal}
        onPointerDown={(e) => {
          uploadBackdropPressRef.current = isPointerOutsideDialog(
            e,
            e.currentTarget
          );
        }}
        onPointerUp={(e) => {
          if (
            uploadBackdropPressRef.current &&
            isPointerOutsideDialog(e, e.currentTarget)
          ) {
            closeUploadModal();
          }
          uploadBackdropPressRef.current = false;
        }}
      >
        <div className="cert-modal-shell">
          <header className="cert-modal-header">
            <div className="cert-modal-heading-group">
              <span className="mono-label">ARCHIVE // NEW ENTRY</span>
              <h1 id="cert-upload-title" className="cert-modal-title">
                Add Certificate or Achievement
              </h1>
            </div>
            <button
              type="button"
              className="cert-modal-close"
              aria-label="Close upload form"
              autoFocus
              onClick={closeUploadModal}
            >
              <CloseIcon />
            </button>
          </header>

          <form className="cert-upload-form" onSubmit={handleUploadSubmit} noValidate>
            <div className="cert-form-field">
              <label htmlFor={`${formId}-file`} className="cert-form-label">
                Certificate File (JPG, PNG, or PDF)
              </label>
              <input
                ref={fileInputRef}
                id={`${formId}-file`}
                type="file"
                accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                className="cert-file-input"
                onChange={handleFileChange}
                required
              />
              {selectedFile && (
                <p className="cert-file-selected">
                  Selected: <span>{selectedFile.name}</span>
                </p>
              )}
            </div>

            <div className="cert-form-row">
              <div className="cert-form-field">
                <label htmlFor={`${formId}-title`} className="cert-form-label">
                  Certificate Title
                </label>
                <input
                  id={`${formId}-title`}
                  type="text"
                  className="cert-form-input"
                  placeholder="e.g. Foundations of Cybersecurity"
                  value={formState.title}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, title: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="cert-form-field">
                <label htmlFor={`${formId}-issuer`} className="cert-form-label">
                  Issuing Organization
                </label>
                <input
                  id={`${formId}-issuer`}
                  type="text"
                  className="cert-form-input"
                  placeholder="e.g. Google / Coursera / KPRIET"
                  value={formState.issuer}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, issuer: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="cert-form-row">
              <div className="cert-form-field">
                <label htmlFor={`${formId}-date`} className="cert-form-label">
                  Date of Completion
                </label>
                <input
                  id={`${formId}-date`}
                  type="text"
                  className="cert-form-input"
                  placeholder="e.g. December 2026"
                  value={formState.date}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, date: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="cert-form-field">
                <label htmlFor={`${formId}-category`} className="cert-form-label">
                  Category
                </label>
                <select
                  id={`${formId}-category`}
                  className="cert-form-input"
                  value={formState.category}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                >
                  {CERTIFICATE_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="cert-form-field">
              <label htmlFor={`${formId}-desc`} className="cert-form-label">
                Short Description
              </label>
              <textarea
                id={`${formId}-desc`}
                rows={3}
                className="cert-form-input cert-form-textarea"
                placeholder="Key concepts covered, skills built, or achievement summary."
                value={formState.description}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                required
              />
            </div>

            <div className="cert-form-field">
              <label htmlFor={`${formId}-verify`} className="cert-form-label">
                External Verification Link (Optional)
              </label>
              <input
                id={`${formId}-verify`}
                type="url"
                className="cert-form-input"
                placeholder="https://verify.example.com/credential"
                value={formState.verificationUrl}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    verificationUrl: e.target.value,
                  }))
                }
              />
            </div>

            {formError && (
              <p className="cert-form-error" role="alert">
                {formError}
              </p>
            )}

            <div className="cert-form-actions">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={closeUploadModal}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                <UploadIcon />
                <span>{isSubmitting ? 'Adding...' : 'Save Certificate'}</span>
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </section>
  );
}
