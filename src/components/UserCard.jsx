export default function UserCard({ user, onEdit, onDelete }) {
    
  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex justify-between items-center">
      <div>
        <h3 className="font-bold text-lg">{user.name}</h3>
        <p className="text-gray-600">{user.email}</p>
      </div>

      <div className="space-x-2">
        <button
          onClick={() => onEdit(user)}
          className="bg-yellow-400 px-3 py-1 rounded"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(user._id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}