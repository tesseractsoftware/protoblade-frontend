import { FiInfo, FiMinusCircle, FiPlusCircle } from "react-icons/fi";

export default function AccordionItem({
  id,
  title,
  infoText,
  selectedInputSection,
  setSelectedInputSection,
  info,
  setInfo,
  disabled,
  children,
}) {
  return (
    <div className={`accordion_item`}>
      <div
        className={`accordion_header ${disabled ? "accordion_header_disabled" : ""}`}
        onClick={() => {
          if (disabled) return;
          setSelectedInputSection((prevSelectedInput) =>
            prevSelectedInput === id ? "" : id,
          );
        }}
      >
        <p>
          {title}
          <span
            className="accordion_header_info_icon"
            onClick={(e) => {
              e.stopPropagation();
              setInfo((prevInfo) => (prevInfo === id ? "" : id));
            }}
          >
            <FiInfo />
          </span>
        </p>
        <div
          className={`accordion_header_icon ${selectedInputSection === id ? "open" : ""} ${disabled ? "accordion_icon_disabled" : ""}`}
        >
          {selectedInputSection === id ? <FiMinusCircle /> : <FiPlusCircle />}
        </div>
      </div>
      {info === id && (
        <div className="accordion_header_info">
          <div className="accordion_header_info_title">
            <FiInfo />
            <span>Info</span>
          </div>
          <p>{infoText}</p>
        </div>
      )}
      <div
        className={`accordion_content ${selectedInputSection === id ? "open" : ""}`}
      >
        <div className="accordion_content_inner">{children}</div>
      </div>
    </div>
  );
}
