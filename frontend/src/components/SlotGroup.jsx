import { Link } from "react-router-dom";
import { toHumanDate } from "../utils/date";

function SlotGroup({ expertId, groupedSlots }) {
  if (!groupedSlots.length) {
    return <p className="muted">No slots available right now.</p>;
  }

  return (
    <div className="slot-groups">
      {groupedSlots.map((group) => (
        <section key={group.date} className="card">
          <h3>{toHumanDate(group.date)}</h3>
          <ul className="slot-list">
            {group.slots.map((slot) => {
              const query = new URLSearchParams({
                date: group.date,
                timeSlot: slot.time
              });
              return (
                <li key={`${group.date}-${slot.time}`}>
                  <Link
                    to={`/book/${expertId}?${query.toString()}`}
                    className={`slot-link ${slot.isBooked ? "disabled" : ""}`}
                    aria-disabled={slot.isBooked}
                    onClick={(event) => {
                      if (slot.isBooked) {
                        event.preventDefault();
                      }
                    }}
                  >
                    <span>{slot.time}</span>
                    <span>{slot.isBooked ? "Booked" : "Available"}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default SlotGroup;
