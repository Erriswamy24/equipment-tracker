function EquipmentList({ equipment, onDelete, onEdit }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Type</th>
          <th>Status</th>
          <th>Last Cleaned</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {equipment.length === 0 ? (
          <tr>
            <td colSpan="5" style={{ padding: "20px", textAlign: "center" }}>
              No equipment available
            </td>
          </tr>
        ) : (
          equipment.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.type}</td>

              {/* Status Badge */}
              <td>
                <span className={`status ${item.status}`}>
                  {item.status}
                </span>
              </td>

              <td>{item.lastCleaned}</td>

              {/* Action Buttons */}
              <td>
                <button
                  className="action-btn edit-btn"
                  onClick={() => onEdit(item)}
                >
                  Edit
                </button>
                <button
                  className="action-btn delete-btn"
                  onClick={() => onDelete(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default EquipmentList;
