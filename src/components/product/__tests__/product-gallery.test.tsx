import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductGallery } from "../product-gallery";

describe("ProductGallery", () => {
  it("should render first image by default", () => {
    render(
      <ProductGallery
        images={["https://placehold.co/800x450?text=Image1"]}
        title="Test Product"
      />
    );
    expect(screen.getByAltText("Test Product - Imagem 1")).toBeInTheDocument();
  });

  it("should show fallback when no images", () => {
    render(<ProductGallery images={[]} title="Test Product" />);
    expect(screen.getByText("Sem imagem")).toBeInTheDocument();
  });

  it("should render thumbnails when multiple images", () => {
    render(
      <ProductGallery
        images={[
          "https://placehold.co/800x450?text=A",
          "https://placehold.co/800x450?text=B",
        ]}
        title="Test"
      />
    );
    expect(screen.getByAltText("Test - Thumb 1")).toBeInTheDocument();
    expect(screen.getByAltText("Test - Thumb 2")).toBeInTheDocument();
  });

  it("should not render thumbnails for single image", () => {
    render(
      <ProductGallery
        images={["https://placehold.co/800x450?text=A"]}
        title="Test"
      />
    );
    expect(screen.queryByAltText("Test - Thumb 1")).toBeNull();
  });

  it("should switch image when clicking thumbnail", async () => {
    const user = userEvent.setup();
    render(
      <ProductGallery
        images={[
          "https://placehold.co/800x450?text=A",
          "https://placehold.co/800x450?text=B",
        ]}
        title="Test"
      />
    );

    await user.click(screen.getByAltText("Test - Thumb 2"));
    expect(screen.getByAltText("Test - Imagem 2")).toBeInTheDocument();
  });

  it("should render video button when videoUrl is provided", () => {
    render(
      <ProductGallery
        images={["https://placehold.co/800x450?text=A"]}
        videoUrl="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        title="Test"
      />
    );
    expect(screen.getByText("▶ Vídeo")).toBeInTheDocument();
  });

  it("should not render video button when no videoUrl", () => {
    render(
      <ProductGallery
        images={[
          "https://placehold.co/800x450?text=A",
          "https://placehold.co/800x450?text=B",
        ]}
        title="Test"
      />
    );
    expect(screen.queryByText("▶ Vídeo")).toBeNull();
  });

  it("should show YouTube embed when video button is clicked", async () => {
    const user = userEvent.setup();
    render(
      <ProductGallery
        images={["https://placehold.co/800x450?text=A"]}
        videoUrl="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        title="Test"
      />
    );

    await user.click(screen.getByText("▶ Vídeo"));
    const iframe = screen.getByTitle("Test - Vídeo");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute(
      "src",
      "https://www.youtube.com/embed/dQw4w9WgXcQ"
    );
  });
});
