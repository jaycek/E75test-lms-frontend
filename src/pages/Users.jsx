import UserCard from "../components/UserCard";


export default function Users({ users, onEdit, onDelete }) {
   console.log(users)
  return (
   
    <div className="space-y-3">
      {users.map((user) => (
        <UserCard
          key={user._id}
          user={user}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}