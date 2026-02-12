import React from "react";
import ValentinePage from "./ValentinePage";

// OPTIONAL: If you want to use local images:
import firstImage from "../public/image1.png";
import secondImage from "../public/image2.jpg";

function App() {
  return (
    <ValentinePage
      // Uncomment these if using local images:
      firstImageSrc={firstImage}
      secondImageSrc={secondImage}
    />
  );
}

export default App;