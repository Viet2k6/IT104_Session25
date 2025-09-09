import { useNavigate } from 'react-router-dom';

const users = [
  { id: 1, name: 'Nguyễn Văn A', email: 'nva@gmail.com', address: 'Hà Nội' },
  { id: 2, name: 'Nguyễn Văn B', email: 'nvb@gmail.com', address: 'Hà Nam' },
  { id: 3, name: 'Nguyễn Văn C', email: 'nvc@gmail.com', address: 'Ninh Bình' },
];

function ListUser() {
  const navigate = useNavigate();
  const handleViewDetail = (userId: number) => {
    navigate(`/user/${userId}`);
  };

  return (
    <div
      style={{
        padding: '2rem',
        fontFamily: 'sans-serif',
        display: 'flex',
        justifyContent: 'center',
        gap: '2rem',
        flexWrap: 'wrap',
      }}
    >
      {users.map((user) => (
        <div
          key={user.id}
          style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '1rem',
            width: '250px',
            backgroundColor: '#f9f9f9',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          }}
        >
          <p>Id: {user.id}</p>
          <p>UserName: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Address: {user.address}</p>
          <button
            onClick={() => handleViewDetail(user.id)}
            style={{
              marginTop: '1rem',
              padding: '0.5rem 1rem',
              backgroundColor: 'grey',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              width: '100%',
            }}
          >
            Xem chi tiết
          </button>
        </div>
      ))}
    </div>
  );
}

export default ListUser;
