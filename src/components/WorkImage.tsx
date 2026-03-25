import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
}

const WorkImage = (props: Props) => {
  return (
    <div className="work-image">
      <a
        className="work-image-in"
        href={props.link}
        target="_blank"
        rel="noreferrer"
        data-cursor={"disable"}
      >
        {props.link && (
          <div className="work-link">
            <MdArrowOutward />
          </div>
        )}
        {props.video ? (
          <video
            src={props.video}
            poster={props.image}
            autoPlay
            muted
            playsInline
            loop
            preload="metadata"
          />
        ) : (
          <img src={props.image} alt={props.alt} />
        )}
      </a>
    </div>
  );
};

export default WorkImage;
