

function Item({ topic }) {
    return (
      <li>
        {topic.title} {topic.done ? "✅" : "⏳"}
      </li>
    );
}

export default Item;