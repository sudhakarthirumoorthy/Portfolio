import { useState, useRef, useEffect } from "react";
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

// Certificates Data

const certificatesData = [
  {
    id: 1,
    title: "Java Programming",
    organization: "Great Learning",
    image: certificateImages[
      "../assets/certificates/java.png"
    ],
    credential: ""
  },

  {
    id: 2,
    title: "HackerRank Certificate",
    organization: "HackerRank",
    image: certificateImages[
      "../assets/certificates/hackerrank.png"
    ],
    credential: ""
  },

  {
    id: 3,
    title: "Certificate Name",
    organization: "Organization Name",
    image: certificateImages[
      "../assets/certificates/certificate3.png"
    ],
    credential: ""
  },

  {
    id: 4,
    title: "Certificate Name",
    organization: "Organization Name",
    image: certificateImages[
      "../assets/certificates/certificate4.png"
    ],
    credential: ""
  }
];

function Certifications() {

  // Selected Certificate

  const [selectedCertificate, setSelectedCertificate] =
    useState(null);

  // References

  const dialogRef = useRef(null);
  const scrollRef = useRef(null);

  // Open Certificate Popup

  useEffect(() => {

    const dialog = dialogRef.current;

    if (selectedCertificate && dialog && !dialog.open) {
      dialog.showModal();
    }

  }, [selectedCertificate]);

  // Close Certificate Popup

  function closeCertificate() {

    dialogRef.current?.close();
    setSelectedCertificate(null);

  }

  // Horizontal Scroll Function

  function scrollCertificates(direction) {

    const container = scrollRef.current;

    if (!container) return;

    const card = container.querySelector(
      ".certificate-card"
    );

    const scrollAmount = card
      ? card.offsetWidth + 20
      : 300;

    container.scrollBy({
      left: direction * scrollAmount,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "instant" : "smooth"
    });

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

        </div>

        {/* Certificate Navigation */}

        <div className="certificate-navigation">

          <p className="certificate-count">

            {certificatesData.length} Certifications

          </p>

          <div className="certificate-scroll-buttons">

            <button
              type="button"
              onClick={() => scrollCertificates(-1)}
              aria-label="Previous certificates"
            >

              <i className="bi bi-arrow-left"></i>

            </button>

            <button
              type="button"
              onClick={() => scrollCertificates(1)}
              aria-label="Next certificates"
            >

              <i className="bi bi-arrow-right"></i>

            </button>

          </div>

        </div>

        {/* Horizontal Certificate Cards */}

        <div
          className="certificates-grid"
          ref={scrollRef}
          tabIndex={0}
          aria-label="Certificate collection"
        >

          {certificatesData.map((certificate) => (

            <article
              className="certificate-card"
              key={certificate.id}
            >

              {/* Certificate Image */}

              <div className="certificate-image">

                {certificate.image ? (

                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    loading="lazy"
                  />

                ) : (

                  <div className="certificate-placeholder">

                    <i className="bi bi-award"></i>

                    <p>Certificate Image</p>

                  </div>

                )}

              </div>

              {/* Certificate Information */}

              <div className="certificate-content">

                <p className="certificate-organization">

                  {certificate.organization}

                </p>

                <h3 className="certificate-title">

                  {certificate.title}

                </h3>

                {/* View Certificate Button */}

                <button
                  type="button"
                  className="certificate-view-btn"
                  disabled={!certificate.image}
                  onClick={() =>
                    setSelectedCertificate(certificate)
                  }
                >

                  <i className="bi bi-eye"></i>

                  View Certificate

                </button>

                {/* Credential Link */}

                {certificate.credential && (

                  <a
                    href={certificate.credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-credential"
                  >

                    Verify Credential

                    <i className="bi bi-arrow-up-right"></i>

                  </a>

                )}

              </div>

            </article>

          ))}

        </div>

        {/* Scroll Information */}

        <p className="certificate-scroll-hint">

          <i className="bi bi-arrow-left-right"></i>

          Scroll to explore more certificates

        </p>

        {/* Certificate Popup */}

        <dialog
          className="certificate-dialog"
          ref={dialogRef}
          onClose={() => setSelectedCertificate(null)}
          aria-labelledby="certificate-dialog-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeCertificate();
            }
          }}
        >

          {selectedCertificate && (

            <div className="certificate-modal-content">

              <button
                type="button"
                className="certificate-close-btn"
                onClick={closeCertificate}
                aria-label="Close certificate"
              >

                <i className="bi bi-x-lg"></i>

              </button>

              <h3 id="certificate-dialog-title">
                {selectedCertificate.title}
              </h3>

              <p>
                {selectedCertificate.organization}
              </p>

              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
              />

            </div>

          )}

        </dialog>

      </div>

    </section>

  );

}

export default Certifications;
