import "./ViewUsers.css";

const ViewUsers = ({ users }) => {
  return (
    <div className="cards">
      {users.map((user, index) => (
        <div className="card" key={user.id} onClick={() => console.log(user)}>
          <img src={user.avatar} alt={user.name} />
          <h3>{user.name}</h3>
          <p>
            {user.city}, {user.age} лет
          </p>
          {index < 10 && <span className="premium-badge">Премиум</span>}
        </div>
      ))}
    </div>
  );
};

export default ViewUsers;
