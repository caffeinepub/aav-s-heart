import Map "mo:core/Map";
import Text "mo:core/Text";
import Storage "blob-storage/Storage";

module {
  type MemoryId = Text;
  type HobbyId = Text;
  type ThoughtPostId = Text;
  type Memory = {
    title : Text;
    description : Text;
    date : Text;
    image : Storage.ExternalBlob;
  };

  type Hobby = {
    name : Text;
    description : Text;
    emoji : Text;
    person : Text;
  };

  type ThoughtPost = {
    title : Text;
    content : Text;
    date : Text;
    image : Storage.ExternalBlob;
  };

  // Migration from old actor type to new actor type.
  public func run(old : { memories : Map.Map<MemoryId, Memory>; hobbies : Map.Map<HobbyId, Hobby> }) : {
    memories : Map.Map<MemoryId, Memory>;
    hobbies : Map.Map<HobbyId, Hobby>;
    thoughtPosts : Map.Map<ThoughtPostId, ThoughtPost>;
  } {
    {
      old with
      thoughtPosts = Map.empty<ThoughtPostId, ThoughtPost>();
    };
  };
};
