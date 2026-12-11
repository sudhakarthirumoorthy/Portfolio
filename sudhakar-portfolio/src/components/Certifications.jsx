import { useState, useEffect, useRef } from "react";
import "./Certifications.css";

// Automatically import certificate images

const certificateImages = import.meta.glob(
  "../assets/certificates/*",
  {
    eager: true,
    query: "?url",
    import: "default"
  }
);

function Certifications() {

  const [selectedCertificate, setSelectedCertificate] =
    useState(null);

  const dialogRef = useRef(null);

  const certificatesData = [
    {
      id: 1,
      title: "Java Programming",
      organization: "Great Learning",
      image:
        certificateImages[
          "../assets/certificates/java.png"
        ],
      credential: ""
    },

    {
      id: 2,
      title: "HackerRank Certificate",
      organization: "HackerRank",
      image:
        certificateImages[
          "../assets/certificates/hackerrank.png"
        ],
      credential: ""
    }
  ];

  // Open certificate popup

  useEffect(() => {

    if (selectedCertificate && dialogRef.current) {

      if (!dialogRef.current.open) {
        dialogRef.current.showModal();
      }

    }

  }, [selectedCertificate]);

  // Close certificate popup

  function closeCertificate() {

    dialogRef.current?.close();
    setSelectedCertificate(null);

  }

  return (

    <section
      id="certifications"
      className="certifications-section"
    >

      <div className="container">

        {/* Section Heading */}

        <div className="section-heading mb-5">

          <p className="section-label">
            06 / CERTIFICATIONS
          </p>

          <h2 className="section-title">
            Always <span>learning.</span>
          </h2>

          <p className="certifications-subtitle">
            Certifications that reflect my commitment
            to continuous learning and professional
            growth.
          </p>

        </div>

        {/* Certificate Grid */}

        <div className="certifications-grid">

          {certificatesData.map((certificate) => (

            <article
              className="certificate-card"
              key={certificate.id}
            >

              {/* Certificate Image */}

              <div className="certificate-cover">

                {certificate.image ? (

                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    className="certificate-image"
                    loading="lazy"
                  />

                ) : (

                  <div className="certificate-placeholder">

                    <i className="bi bi-award"></i>

                    <span>Certificate image pending</span>

                  </div>

                )}

                <span className="certificate-award">

                  <i className="bi bi-patch-check"></i>

                </span>

              </div>

              {/* Certificate Content */}

              <div className="certificate-content">

                <p className="certificate-organization">
                  {certificate.organization}
                </p>

                <h3 className="certificate-title">
                  {certificate.title}
                </h3>

                {/* Certificate Buttons */}

                <div className="certificate-actions">

                  <button
                    type="button"
                    className="certificate-view"
                    disabled={!certificate.image}
                    onClick={() =>
                      setSelectedCertificate(certificate)
                    }
                  >

                    <i className="bi bi-eye"></i>

                    View Certificate

                    <i className="bi bi-arrow-up-right"></i>

                  </button>

                  {certificate.credential && (

                    <a
                      href={certificate.credential}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="certificate-link"
                    >

                      <i className="bi bi-link-45deg"></i>

                      View Credential

                    </a>

                  )}

                </div>

              </div>

            </article>

          ))}

        </div>

      </div>

      {/* Certificate Preview Popup */}

      <dialog
        ref={dialogRef}
        className="certificate-modal"
        aria-labelledby="certificate-modal-title"
        onClose={() => setSelectedCertificate(null)}
        onClick={(event) => {

          if (event.target === event.currentTarget) {
            closeCertificate();
          }

        }}
      >

        {selectedCertificate && (

          <div className="certificate-modal-content">

            <div className="certificate-modal-header">

              <h3 id="certificate-modal-title">
                {selectedCertificate.title}
              </h3>

              <button
                type="button"
                className="certificate-close"
                onClick={closeCertificate}
                aria-label="Close certificate"
                autoFocus
              >

                <i className="bi bi-x-lg"></i>

              </button>

            </div>

            <img
              src={selectedCertificate.image}
              alt={selectedCertificate.title}
              className="certificate-full-image"
            />

          </div>

        )}

      </dialog>

    </section>

  );

}

export default Certifications;
