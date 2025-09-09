import { useState } from "react";
import "./individual-group.css";
import { useEffect } from "react";
import { useContext } from "react";
import { GroupContext } from "../context/group-context";
import { useNavigate } from "react-router-dom";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const IndividualGroup = ({ mobileView }) => {
  const initialNoteContentState = {
    message: "",
    time: "",
    date: "",
  };

  const today = new Date();
  const year = today.getFullYear();
  const month = monthNames[today.getMonth()];
  const day = today.getDate();

  const date = `${day} ${month.substring(0, 3)} ${year}`;
  const time = today.toLocaleString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const [noteContent, setNoteContent] = useState(initialNoteContentState);
  const [btnDisabled, setBtnDisabled] = useState(true);
  const navigate = useNavigate();

  const { setSelectedGroup, selectedGroup, addNote } = useContext(GroupContext);

  useEffect(() => {
    if (noteContent.message.trim() == "") setBtnDisabled(true);
    else setBtnDisabled(false);

    if (!selectedGroup) navigate("/", { replace: true });
  }, [noteContent, navigate, selectedGroup]);

  const handleChange = (e) => {
    setNoteContent({ message: e.target.value });
  };

  const saveNote = () => {
    const newNote = {
      ...noteContent,
      date: date,
      time: time,
    };
    setNoteContent(newNote);
    addNote(selectedGroup.groupId, newNote);
    setNoteContent(initialNoteContentState);
  };

  const handleEnter = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveNote();
    }
  };

  const handleBackButton = () => {
    setSelectedGroup(null);
    navigate("/", { replace: true });
  };

  return (
    <>
      {selectedGroup && (
        <div id="indi-group-viewer">
          <div id="heading">
            {mobileView && (
              <div id="back-btn" onClick={handleBackButton}>
                <img src="back.png" alt="back-button" />
              </div>
            )}
            <div
              style={{ backgroundColor: `${selectedGroup.color}` }}
              id="group-icon"
            >
              {selectedGroup.initials}
            </div>
            <div style={{ display: "grid", placeItems: "center" }}>
              {selectedGroup.name}
            </div>
          </div>
          <div id="notes-container">
            {selectedGroup.messages.map((note, index) => (
              <div key={index} className="note">
                <div>{note.message}</div>
                <div id="note-metadata" style={{ display: "flex" }}>
                  <div>{note.date}</div>
                  <ul>
                    <li>{note.time}</li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <div id="text-area-cont">
            <textarea
              onKeyDown={handleEnter}
              name="note-text"
              onChange={handleChange}
              placeholder="Enter your text here..."
              value={noteContent.message}
            />
            <button
              id="send-button"
              style={{ cursor: btnDisabled ? "not-allowed" : "pointer" }}
              disabled={btnDisabled}
            >
              <img
                src={btnDisabled ? "disabled-send.png" : "abled-send.png"}
                alt="send-button"
                width={20}
                onClick={saveNote}
              />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
export default IndividualGroup;
