type HeaderProps = {
  title: string;
};

const LayoutHeader = ({ title }: HeaderProps) => {
  return (
    <>
      {title && (
        <div
          className="
            font-extrabold
          "
        >
          {title}
        </div>
      )}
    </>
  );
};

export default LayoutHeader;
