import "./filler-image.css";

const FillerImage = () => {
  return (
    <section id="notes-section">
      <img src="hero.png" alt="filler-image" id="hero-img" />
      <div id="title-and-text">
        <h1>Pocket Notes</h1>
        <p>
          Send and receive messages without keeping your phone online. Use
          Pocket Notes on up to 4 linked devices and 1 mobile phone
        </p>
      </div>
      <aside id="bottom-text">
        <img src="lock.png" alt="lock" width="10px" height="13px" />
        <p>end-to-end-encrypted</p>
      </aside>
    </section>
  );
};

export default FillerImage;
