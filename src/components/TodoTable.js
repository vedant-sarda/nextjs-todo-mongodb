export default function TodoTable({ tasks }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th align="left">Title</th>
          <th align="left">Slug</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((t) => (
          <tr key={t._id}>
            <td>{t.title}</td>
            <td>{t.slug}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
