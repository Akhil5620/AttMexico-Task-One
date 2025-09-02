import React from "react";
import { Button } from "react-bootstrap";

const LeftPanel = ({ onSelect }) => {
  return (
    <div className="col-lg-12">
      <Button
        variant="primary"
        className="me-2 mt-2 mb-2"
        onClick={() => onSelect("https://www.wikipedia.org")}
      >
        Wikipedia
      </Button>
      <Button
        variant="success"
        className="me-2 mt-2 mb-2"
        onClick={() => onSelect("https://archive.org")}
      >
        Archive
      </Button>
    </div>
  );
};

export default LeftPanel;