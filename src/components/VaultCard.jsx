import React, { useState } from "react";
import "./VaultCard.css";

const VaultCard = ({
  id,
  santaName,
  santaPic,
  about,
  collegeName,
  overlayImg,
  phoneNumber,
  instagramId,
  onDelete,
  isAdmin,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [copyStatus, setCopyStatus] = useState(false);

  const shareableUrl = `${window.location.origin}/collections?view=${id}`;

  // ✅ DOWNLOAD IMAGE LOGIC
  const handleDownloadImage = async () => {
    try {
      const response = await fetch(santaPic);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${santaName.replace(/\s+/g, "_")}_Santa.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (err) {
      // fallback
      window.open(santaPic, "_blank");
    }
  };

  // --- WHATSAPP (ADMIN ONLY) ---
  const handleWhatsAppMessage = (e) => {
    if (e) e.preventDefault();
    if (!phoneNumber) return alert("No phone number registered.");

    const cleanNumber = phoneNumber.replace(/\D/g, "");
    const message = encodeURIComponent(
      "🎁 *A Special Message from Team STUDENTMITRA* 🎁\n\n" +
      "Hello *" + santaName + "* 👋,\n" +
      "Mee kosam oka *Secret Santa message* ready ga undi 🎄✨\n\n" +
      "Tap the link below to reveal your gift 👇\n" +
      shareableUrl + "\n\n" +
      "With love ❤️,\n" +
      "*Team STUDENTMITRA*"
    );

    window.open(`https://wa.me/${cleanNumber}?text=${message}`, "_blank");
  };

  // --- INSTAGRAM SHARE (ADMIN ONLY) ---
  const handleInstagramShare = () => {
    navigator.clipboard.writeText(
      `Check out this gift in the Apricity Vault: ${shareableUrl}`
    );

    setCopyStatus(true);
    setTimeout(() => setCopyStatus(false), 2000);

    const instaLink = instagramId
      ? `https://instagram.com/${instagramId.replace("@", "")}`
      : `https://www.instagram.com/direct/inbox/`;

    window.open(instaLink, "_blank");
  };

  return (
    <>
      <div className={`xmas-card-container ${isOpen ? "is-open" : ""}`}>
        {isAdmin && (
          <button className="admin-purge" onClick={() => onDelete(id)}>
            <i className="fas fa-trash"></i>
          </button>
        )}

        <div className="card-inner-structure">
          {/* CLOSED GIFT */}
          <div className="gift-lid-layer" onClick={() => setIsOpen(true)}>
            <div
              className="gift-box-design"
              style={{ backgroundImage: `url(${overlayImg})` }}
            >
              <div className="ribbon-cross-v"></div>
              <div className="ribbon-cross-h"></div>
              <div className="gift-tag-paper">
                <p className="tag-to">TO: {santaName}</p>
                <p className="tag-from">FROM: APRICITY</p>
                <div className="click-indicator">TAP TO OPEN</div>
              </div>
            </div>
          </div>

          {/* OPEN GIFT */}
          <div className="santa-reveal-layer">
            <div className="profile-top">
              <img src={santaPic} alt={santaName} className="main-santa-img" />
              <div className="college-ribbon">{collegeName}</div>
            </div>

            <div className="profile-bottom">
              <h3 className="santa-name-text">{santaName}</h3>
              <p className="santa-bio-text">
                "{about || "Wishing you a Jolly Christmas!"}"
              </p>

              <div className="festive-action-bar">
                <button
                  className="btn-festive view"
                  onClick={() => setShowImageModal(true)}
                >
                  <i className="fas fa-expand-alt"></i>
                </button>

                {isAdmin && (
                  <button
                    onClick={handleInstagramShare}
                    className="btn-festive insta"
                  >
                    <i className={copyStatus ? "fas fa-check" : "fab fa-instagram"}></i>
                  </button>
                )}

                {isAdmin && phoneNumber && (
                  <button
                    onClick={handleWhatsAppMessage}
                    className="btn-festive whatsapp"
                  >
                    <i className="fab fa-whatsapp"></i>
                  </button>
                )}
              </div>

              <button className="rewrap-link" onClick={() => setIsOpen(false)}>
                Re-wrap Gift
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ IMAGE MODAL WITH DOWNLOAD */}
      {showImageModal && (
        <div
          className="image-preview-overlay"
          onClick={() => setShowImageModal(false)}
        >
          <div
            className="image-preview-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-preview"
              onClick={() => setShowImageModal(false)}
            >
              &times;
            </button>

            <div className="modal-frame">
              <img src={santaPic} alt={santaName} className="full-santa-img" />

              <div className="modal-caption">
                <h4>{santaName}</h4>
                <p>🎄 {collegeName}</p>

                {/* DOWNLOAD BUTTON */}
                <center>
                <button
                  onClick={handleDownloadImage}
                  className="btn-festive download"
                  
                >
                  <i className="fas fa-download"></i> &nbsp;Download
                </button></center>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VaultCard;
