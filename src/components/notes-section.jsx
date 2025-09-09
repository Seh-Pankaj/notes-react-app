import FillerImage from "./filler-image";
import IndividualGroup from "./individual-group";
import { useContext } from "react";
import { GroupContext } from "../context/group-context";

const NotesSection = () => {
  const { selectedGroup } = useContext(GroupContext);

  return <>{selectedGroup ? <IndividualGroup /> : <FillerImage />}</>;
};
export default NotesSection;
