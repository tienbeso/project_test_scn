const UserList = () => {
    const users = [
        { id: 1, firstName: "An", lastName: "Nguyễn Văn" },
        { id: 2, firstName: "Bình", lastName: "Trần Thị" },
        { id: 3, firstName: "Chi", lastName: "Lê Văn" }
    ];


    return (
        <ul>
            {users.map((user) => (
                <li key={user.id}>Họ và tên: {user.lastName} {user.firstName}
                </li>
            ))}
        </ul>
    );
};

export default UserList;
