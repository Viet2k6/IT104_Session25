import { useParams } from 'react-router-dom';

const users = [
  { id: 1, name: 'Nguyễn Văn A', email: 'nva@gmail.com', address: 'Hà Nội' },
  { id: 2, name: 'Nguyễn Văn B', email: 'nvb@gmail.com', address: 'Hà Nam' },
  { id: 3, name: 'Nguyễn Văn C', email: 'nvc@gmail.com', address: 'Ninh Bình' },
];

function UserDetail() {
  const { userId } = useParams();
  const user = users.find((u) => u.id === Number(userId));

  if (!user) {
    return (
      <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
        <h2>Không tìm thấy người dùng</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h2>Thông tin chi tiết</h2>
      <p><strong>Id:</strong> {user.id}</p>
      <p><strong>UserName:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Address:</strong> {user.address}</p>
    </div>
  );
}

export default UserDetail;
