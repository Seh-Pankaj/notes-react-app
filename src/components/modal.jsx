import { useState } from "react";
import "./modal.css";
import { useContext } from "react";
import { GroupContext } from "../context/group-context";

const Modal = ({ setShowModal }) => {
  const colors = [
    "rgb(179, 139, 250)",
    "rgb(255, 121, 242)",
    "rgb(67, 230, 252)",
    "rgb(241, 149, 118)",
    "rgb(0, 71, 255)",
    "rgb(102, 145, 255)",
  ];

  const { addGroup, groups } = useContext(GroupContext);

  const [groupName, setGroupName] = useState(null);
  const [groupColor, setGroupColor] = useState(null);
  const [nameError, setNameError] = useState(null);
  const [colorError, setColorError] = useState(null);

  const handleClose = () => {
    setShowModal(false);
  };

  const doNothing = (e) => {
    e.stopPropagation();
  };

  const handleNameChange = (e) => {
    setGroupName(e.target.value.trim());
  };

  const handleColorChange = (e) => {
    setGroupColor(e.target.style.backgroundColor);
  };

  const createGroup = () => {
    setColorError(null);
    setNameError(null);
    let hasError = false;
    if (!groupName || groupName === "") {
      setNameError("Name cannot be empty");
      hasError = true;
    } else if (groupName.length <= 2) {
      setNameError("Name cannot be less than 2 characters");
      hasError = true;
    } else {
      const matched = groups.some((grp) => grp.name === groupName);
      if (matched) {
        setNameError("Group name already present");
        hasError = true;
      }
    }
    if (!groupColor) {
      setColorError("Color need to be selected");
      hasError = true;
    }

    if (hasError) return;

    let initials = "";
    const initialsArray = groupName.split(" ");

    for (let index = 0; index < Math.min(initialsArray.length, 2); index++) {
      initials += initialsArray[index].charAt(0).toUpperCase();
    }
    const newGroup = {
      name: groupName,
      initials: initials,
      color: groupColor,
      messages: [],
      groupId: crypto.randomUUID(),
    };
    addGroup(newGroup);
    setShowModal(false);
  };

  return (
    <div id="modal-container" onClick={handleClose}>
      <div id="modal" onClick={doNothing}>
        <h3>Create New Group</h3>
        <div>
          <label htmlFor="group-name">Group Name</label>
          <input
            type="text"
            placeholder="Enter group name"
            name="group-name"
            id="group-name"
            onChange={handleNameChange}
          />
          {nameError && <div>{nameError}</div>}
        </div>
        <div>
          <span id="group-color">Choose Color</span>
          {colors.map((color) => (
            <span
              key={color}
              style={{
                backgroundColor: color,
                border: color === groupColor ? "2px solid black" : "none",
              }}
              className="color-cont"
              onClick={handleColorChange}
            ></span>
          ))}
          {colorError && <div>{colorError}</div>}
        </div>
        <div>
          <button style={{ float: "right" }} onClick={createGroup}>
            Create
          </button>
        </div>
      </div>
    </div>
  );
};
export default Modal;
