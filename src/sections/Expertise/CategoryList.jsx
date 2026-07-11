import { motion } from "framer-motion";

function CategoryList({ data, active, setActive }) {
  return (
    <div className="category-list">
      {data.map((item) => (
        <motion.button
          key={item.id}
          className={`category-btn ${active.id === item.id ? "active" : ""}`}
          onMouseEnter={() => setActive(item)}
        >
          {item.title}
        </motion.button>
      ))}
    </div>
  );
}

export default CategoryList;