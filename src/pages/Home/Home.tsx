import { Row, Col, Spinner, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import ArticleCard from "../../components/ArticleCard";
import { useRSS } from "../../hooks/useRSS";
import { useFeeds } from "../../hooks/useFeeds";
import { MD5 } from "crypto-js";
import "./Home.css";

const Home = () => {
  const { items, loading, error } = useRSS();
  const { feeds } = useFeeds();

  return (
    <>
      {loading && (
        <div className="d-flex justify-content-center my-5">
          <Spinner animation="border" variant="primary" role="status">
            <span className="visually-hidden">Loading feed...</span>
          </Spinner>
        </div>
      )}

      {error && (
        <Alert variant="danger" className="my-4">
          {error}
        </Alert>
      )}

      {!loading && !error && feeds.length === 0 && (
        <Alert variant="info" className="my-4 text-center py-5">
          <h4 className="alert-heading">
            You haven't added any RSS feeds yet.
          </h4>
          <p className="mb-0">
            Head over to the <Link to="/settings">Settings Page</Link> to add
            your first one.
          </p>
        </Alert>
      )}

      {!loading && !error && feeds.length > 0 && items.length === 0 && (
        <Alert variant="warning" className="my-4">
          No articles found for your current feeds.
        </Alert>
      )}

      {!loading && !error && items.length > 0 && (
        <Row xs={1} md={2} lg={3} className="g-4 mb-5">
          {items.map((item, index) => {
            const hash = MD5(item.link || item.title).toString();
            const safeKey = `${hash}-${index}`;

            return (
              <Col key={safeKey}>
                <ArticleCard item={item} />
              </Col>
            );
          })}
        </Row>
      )}
    </>
  );
};

export default Home;
