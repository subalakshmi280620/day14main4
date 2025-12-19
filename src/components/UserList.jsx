import UserItem from "./UserItem";

const UserList = ({ users, onDelete, onEdit }) => {
  return (
    <ul>
      {users.map(user => (
        <UserItem
          key={user.id}
          user={user}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
};

export default UserList;
