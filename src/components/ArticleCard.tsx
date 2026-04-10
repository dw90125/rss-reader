import { Card, Button, Badge, Ratio, Dropdown } from "react-bootstrap";
import { ExternalLink, Share2 } from "lucide-react";
import {
  FacebookShareButton,
  FacebookIcon,
  XShareButton,
  XIcon,
  LinkedinShareButton,
  LinkedinIcon,
} from "react-share";
import type { RSSItem } from "../types/rss";

interface ArticleCardProps {
  item: RSSItem;
}

const ArticleCard = ({ item }: ArticleCardProps) => {
  return (
    <Card className="h-100 shadow-sm border-0">
      {item.thumbnail && (
        <Ratio aspectRatio="16x9">
          <Card.Img
            variant="top"
            src={item.thumbnail}
            alt={item.title}
            className="object-fit-cover"
          />
        </Ratio>
      )}
      <Card.Body className="d-flex flex-column">
        {item.feedName && (
          <div className="mb-1">
            <Badge bg="secondary">{item.feedName}</Badge>
          </div>
        )}
        <Card.Title className="h5 fw-bold">{item.title}</Card.Title>

        {item.pubDate && (
          <div className="small text-muted">
            {new Date(item.pubDate).toLocaleDateString()}
          </div>
        )}
        {item.author && <div className="small text-muted">{item.author}</div>}

        <Card.Text className="text-muted mb-4">
          {item.description.replace(/<[^>]*>?/gm, "").substring(0, 150)}...
        </Card.Text>

        <div className="mt-auto d-flex align-items-center">
          <Button
            variant="primary"
            href={item.link}
            target="_blank"
            className="rounded-pill px-4"
          >
            Read <ExternalLink size={14} className="ms-1" />
          </Button>

          <Dropdown drop="up" className="ms-auto">
            <Dropdown.Toggle
              variant="light"
              className="rounded-circle p-2 share-button"
            >
              <Share2 size={18} className="text-primary" />
            </Dropdown.Toggle>

            <Dropdown.Menu
              align="end"
              className="shadow border-0 p-2 share-buttons"
            >
              <div className="d-flex gap-2">
                <FacebookShareButton url={item.link} title={item.title}>
                  <FacebookIcon size={32} round />
                </FacebookShareButton>

                <XShareButton url={item.link} title={item.title}>
                  <XIcon size={32} round />
                </XShareButton>

                <LinkedinShareButton url={item.link}>
                  <LinkedinIcon size={32} round />
                </LinkedinShareButton>
              </div>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ArticleCard;
