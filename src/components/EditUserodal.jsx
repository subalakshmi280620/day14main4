import { useState } from "react";

const EditUserModal = ({ user, onUpdate, onClose }) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({ ...user, name, email });
  };

  return (
    <div style={{ background: "#000000aa", padding: "20px" }}>
      <div style={{ background: "#fff", padding: "20px" }}>
        <h3>Edit User</h3>

        <form onSubmit={handleSubmit}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button>Save</button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditUserModal;
