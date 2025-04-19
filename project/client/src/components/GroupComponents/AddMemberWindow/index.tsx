// import { ModalWindow } from "../../ModalWindow";
// import "./styles.scss";

// import React from "react";

// function AddMemberWindow() {
//   return (
//     <ModalWindow
//       open={createWindowOpen}
//       onClose={closeModalWindow}
//       onSubmit={addUsers}
//       title={`Add more ${addOwners ? "owners" : "members"}`}
//       type="form"
//     >
//       <HoveringInput
//         type="text"
//         placeholder="Start typing name..."
//         value={addMemberSearch}
//         onChange={setAddMemberSearch}
//       />
//       <div className="group-selected-users">
//         {[...selectedUsers].map((u) => (
//           <SelectedUser
//             key={u.name}
//             user={u}
//             onClick={() =>
//               setSelectedUsers(
//                 new Set([...selectedUsers].filter((f) => f.id !== u.id))
//               )
//             }
//             glow={doubleSelectedUsers.includes(u.id)}
//           />
//         ))}
//       </div>
//       {availableUsers && (
//         <div className="group-user-search-list">
//           {availableUsers?.map((u) => (
//             <AvailableUserLine
//               key={u.name}
//               user={u}
//               onClick={() => selectUser(u)}
//             />
//           ))}
//         </div>
//       )}
//     </ModalWindow>
//   );
// }

// export default AddMemberWindow;
