import React from "react";
interface ContactProps {
  name: string;
  place: string;
}

class Contact extends React.Component<ContactProps> {
  constructor(props: ContactProps) {
    super(props);
  }

  render() {
    const { name, place } = this.props;
    return (
      <div>
        Hi I am class component with some props<h1>{name}</h1>
        <h2>{place}</h2>
      </div>
    );
  }
}
export default Contact;
