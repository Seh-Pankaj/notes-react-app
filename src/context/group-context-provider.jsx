import { useState } from "react";
import { GroupContext } from "./group-context";
import { useEffect } from "react";

const GroupContextProvider = ({ children }) => {
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);

  const [mobileView, setMobileView] = useState(false);

  const [dbase, setDbase] = useState(null);

  useEffect(() => {
    const request = indexedDB.open("NotesAppDB", 1);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      db.createObjectStore("groups", {
        keyPath: "groupId",
      });
    };

    request.onsuccess = (event) => {
      const db = event.target.result;
      setDbase(db);

      const tx = db.transaction("groups", "readonly");
      const store = tx.objectStore("groups");

      const getAllRequest = store.getAll();
      getAllRequest.onsuccess = () => {
        setGroups(getAllRequest.result);
      };
    };

    request.onerror = (event) => {
      console.error("Database error:", event.target.error);
    };
  }, []);

  const addGroup = (group) => {
    if (!dbase) throw Error("Failed to add group");

    const tx = dbase.transaction("groups", "readwrite");
    const store = tx.objectStore("groups");
    const addRequest = store.add(group);

    addRequest.onsuccess = () => {
      setGroups([...groups, group]);
    };

    addRequest.onerror = (err) => {
      console.log("error in making group", err);
    };
  };

  const addNote = (groupId, message) => {
    if (!dbase) throw Error("Failed to add notes");

    const tx = dbase.transaction("groups", "readwrite");
    const store = tx.objectStore("groups");

    const getGroupRequest = store.get(groupId);

    getGroupRequest.onsuccess = () => {
      const group = getGroupRequest.result;

      group.messages.push(message);

      const addNoteRequest = store.put(group);

      addNoteRequest.onsuccess = () => {
        setGroups((prev) =>
          prev.map((grp) => (grp.groupId === groupId ? group : grp))
        );
        setSelectedGroup(group);
      };
    };
  };

  return (
    <GroupContext
      value={{
        addGroup,
        addNote,
        groups,
        selectedGroup,
        setSelectedGroup,
        mobileView,
        setMobileView,
      }}
    >
      {children}
    </GroupContext>
  );
};
export default GroupContextProvider;
