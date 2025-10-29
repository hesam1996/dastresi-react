type Props = {
  image: string;
  title: string;
  description: string;
};

export const WhyChooseUsComponent = ({ title, description, image }: Props) => {
  return (
    <div className="text-center">
      <img src={image} className="w-64px mx-auto" />

      <h5 className="text-center mt-3 fs-6 text-black">{title}</h5>

      <p className="text-center mt-3 lineHeight30px">{description}</p>
    </div>
  );
};
