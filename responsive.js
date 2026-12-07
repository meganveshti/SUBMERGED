(() => {
  const mobile = () => window.innerWidth <= 768;

  const landingOriginale = cinematicLanding;
  const pulsanteOriginale = cinematicButtonBounds;
  const posizioneOriginale = posizioneSchedaNave;
  const drawOriginale = draw;

  cinematicButtonBounds = function () {
    if (!mobile()) return pulsanteOriginale();

    return {
      x: width / 2 - 90,
      y: height * 0.53,
      w: 180,
      h: 48
    };
  };

  cinematicLanding = function () {
    if (!mobile()) return landingOriginale();

    cinematicBegin();

    push();
    noStroke();
    texture(oceanBackground);
    rectMode(CORNER);

    let s = max(
      width / oceanBackground.width,
      height / oceanBackground.height
    );

    let imgW = oceanBackground.width * s;
    let imgH = oceanBackground.height * s;

    rect(
      (width - imgW) / 2,
      (height - imgH) / 2,
      imgW,
      imgH
    );

    pop();

    cinematicDrawParticles(0, 0);
    cinematicVignette(95);

    push();
    textFont(titleFont);
    textStyle(NORMAL);
    noStroke();

    let titleSize = min(58, width * 0.105);

    fill(210, 232, 240);

    cinematicTrackedText(
      "SUBMERGED",
      width / 2,
      height * 0.40,
      titleSize,
      titleSize * 0.12
    );

    pop();

    textFont(myFont);
    textStyle(NORMAL);
    fill(170, 205, 220, 240);

    cinematicTrackedText(
      "Ogni relitto custodisce una storia.",
      width / 2,
      height * 0.46,
      min(16, width / 25),
      0.3
    );

    cinematicButton();
    cinematicSkip();

    noStroke();
    textFont(myFont);
    textSize(16);
    textAlign(LEFT, CENTER);
    fill(190, 220, 235, 210);
    text("Info", 55, height - 82);

    cinematicEnd();
  };

  posizioneSchedaNave = function () {
    let posizione = posizioneOriginale();

    if (!mobile()) return posizione;

    posizione.x = (width - 285) / 2;
    posizione.y = max(105, height - 310);

    return posizione;
  };

  let zoomMobileAttivo = false;
  let zoomDesktop = 480;

  draw = function () {
    if (mobile() && statoSito === "GLOBO") {
      if (!zoomMobileAttivo) {
        zoomDesktop = zoomLevel;

        let cameraZ = height / 2 / tan(PI / 6);

        zoomLevel = max(
          480,
          500 - cameraZ +
          cameraZ * 400 / (width * 0.70)
        );

        currentZoom = zoomLevel;
        zoomMobileAttivo = true;
      }
    } else if (zoomMobileAttivo) {
      zoomLevel = zoomDesktop;
      currentZoom = zoomDesktop;
      zoomMobileAttivo = false;
    }

    drawOriginale();
  };

  const stile = document.createElement("style");

  stile.textContent = `
    @media (max-width: 768px) {
      canvas {
        touch-action: none;
      }

      #relazioneButton {
        font-size: 15px !important;
      }

      #schedaCompletaRelitto {
        max-width: calc(100vw - 24px);
        max-height: 90dvh;
        box-sizing: border-box;
      }
    }
  `;

  document.head.appendChild(stile);
})();