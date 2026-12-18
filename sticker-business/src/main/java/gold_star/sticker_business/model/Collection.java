package gold_star.sticker_business.model;

import java.util.Objects;
import java.util.Set;

public class Collection {

  private final int id;
  private final String name;
  private final Set<Sticker> stickers;

  public Collection(int id, String name, Set<Sticker> stickers) {
    this.id = id;
    this.name = name;
    this.stickers = stickers;
  }

  public int getId() {
    return id;
  }

  public String getName() {
    return name;
  }

  public Set<Sticker> getStickers() {
    return stickers;
  }

  @Override
  public boolean equals(Object object) {
    if (this == object) {
      return true;
    }
    if (!(object instanceof Collection collection)) {
      return false;
    }
    return id == collection.id
        && Objects.equals(name, collection.name)
        && Objects.equals(stickers, collection.stickers);
  }

  @Override
  public int hashCode() {
    return Objects.hash(id, name, stickers);
  }

  @Override
  public String toString() {
    return "Collection{" + "id=" + id + ", name='" + name + '\'' + ", stickers=" + stickers + '}';
  }
}
