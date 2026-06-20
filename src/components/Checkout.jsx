import { useState } from "react";

function Checkout() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      name === "" ||
      email === "" ||
      address === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    alert("Order Placed Successfully!");

    setName("");
    setEmail("");
    setAddress("");
  };

  return (
    <div>
      <h2>Checkout</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Full Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <br />
        <br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Enter Address"
          value={address}
          onChange={(e) =>
            setAddress(e.target.value)
          }
        />

        <br />
        <br />

        <button type="submit">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;