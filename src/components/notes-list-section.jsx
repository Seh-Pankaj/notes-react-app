import { useState } from "react";
import "./notes-list-section.css";
import Modal from "./modal";
import { useContext } from "react";
import { GroupContext } from "../context/group-context";
import { useNavigate } from "react-router-dom";

const NotesListSection = ({ mobileView }) => {
  const [showModal, setShowModal] = useState(false);
  const { groups, selectedGroup, setSelectedGroup } = useContext(GroupContext);

  const navigate = useNavigate();

  const handleGroupClick = (group) => {
    if (mobileView) {
      navigate(`/${group.groupId}`);
    }
    setSelectedGroup(group);
  };

  const handleModalClick = () => {
    setShowModal(true);
  };

  return (
    <section id="notes-list-section">
      <h2 id="notes-list-title">Pocket Notes</h2>
      <div id="blur-cont"></div>
      <div id="notes-list">
        {groups.map((group, index) => (
          <div
            key={index}
            className="group-cont"
            onClick={() => handleGroupClick(group)}
            style={{
              backgroundColor:
                selectedGroup === group ? "#2f2f2f2b" : "transparent",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                backgroundColor: `${group.color}`,
              }}
              id="group-icon"
            >
              {group.initials}
            </div>
            <div id="group-name">{group.name}</div>
          </div>
        ))}
      </div>
      <button onClick={handleModalClick} id="add-group">
        +
      </button>
      {showModal && <Modal setShowModal={setShowModal} />}
    </section>
  );
};
export default NotesListSection;
