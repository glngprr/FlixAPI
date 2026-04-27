export default function Skeleton() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      {/* Skeleton untuk Poster */}
      <div
        className="skeleton"
        style={{ width: "100%", height: "330px" }}
      ></div>

      {/* Skeleton untuk Text (Judul & Info) */}
      <div
        className="skeleton"
        style={{ width: "80%", height: "20px", borderRadius: "4px" }}
      ></div>
      <div
        className="skeleton"
        style={{ width: "50%", height: "16px", borderRadius: "4px" }}
      ></div>
    </div>
  );
}
