import React from "react";

const MainContent = ({ src }) => {
  return (
    <div className="content">
      <iframe
        src={src}
        title="Main Content Frame"
        width="100%"
        height="860"
        style={{ border: "none" }}
      />
    </div>
  );
};

export default MainContent;