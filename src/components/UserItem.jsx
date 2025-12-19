const UserItem = ({ user, onDelete, onEdit }) => {
  return (
    <li>
      <strong>{user.name}</strong> – {user.email}

      <button onClick={() => onEdit(user)}>Edit</button>
      <button onClick={() => onDelete(user.id)}>Delete</button>
    </li>
  );
};

export default UserItem;
