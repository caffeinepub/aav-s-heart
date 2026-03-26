import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import Migration "migration";

(with migration = Migration.run)
actor {
  include MixinStorage();

  // Types
  type Password = Text;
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
    person : Text; // "his" or "hers"
  };

  type ThoughtPost = {
    title : Text;
    content : Text;
    date : Text;
    image : Storage.ExternalBlob;
  };

  module Memory {
    public func compare(memory1 : Memory, memory2 : Memory) : Order.Order {
      Text.compare(memory1.title, memory2.title);
    };
  };

  module Hobby {
    public func compare(hobby1 : Hobby, hobby2 : Hobby) : Order.Order {
      Text.compare(hobby1.name, hobby2.name);
    };
  };

  module ThoughtPost {
    public func compare(post1 : ThoughtPost, post2 : ThoughtPost) : Order.Order {
      Text.compare(post1.title, post2.title);
    };
  };

  // Password
  let sitePassword : Password = "aavandsurya";

  // Storage
  let memories = Map.empty<MemoryId, Memory>();
  let hobbies = Map.empty<HobbyId, Hobby>();
  let thoughtPosts = Map.empty<ThoughtPostId, ThoughtPost>();

  // Password Verification
  public shared ({ caller }) func verifyPassword(input : Password) : async Bool {
    input == sitePassword;
  };

  // Memories CRUD
  public shared ({ caller }) func createMemory(id : MemoryId, memory : Memory) : async () {
    if (memories.containsKey(id)) { Runtime.trap("Memory already exists") };
    memories.add(id, memory);
  };

  public query ({ caller }) func getMemory(id : MemoryId) : async Memory {
    switch (memories.get(id)) {
      case (null) { Runtime.trap("Memory not found") };
      case (?memory) { memory };
    };
  };

  public query ({ caller }) func getAllMemories() : async [Memory] {
    memories.values().toArray().sort();
  };

  public shared ({ caller }) func updateMemory(id : MemoryId, memory : Memory) : async () {
    if (not memories.containsKey(id)) { Runtime.trap("Memory does not exist") };
    memories.add(id, memory);
  };

  public shared ({ caller }) func deleteMemory(id : MemoryId) : async () {
    if (not memories.containsKey(id)) { Runtime.trap("Memory does not exist") };
    memories.remove(id);
  };

  // Hobbies CRUD
  public shared ({ caller }) func createHobby(id : HobbyId, hobby : Hobby) : async () {
    if (hobbies.containsKey(id)) { Runtime.trap("Hobby already exists") };
    hobbies.add(id, hobby);
  };

  public query ({ caller }) func getHobby(id : HobbyId) : async Hobby {
    switch (hobbies.get(id)) {
      case (null) { Runtime.trap("Hobby not found") };
      case (?hobby) { hobby };
    };
  };

  public query ({ caller }) func getAllHobbies() : async [Hobby] {
    hobbies.values().toArray().sort();
  };

  public shared ({ caller }) func updateHobby(id : HobbyId, hobby : Hobby) : async () {
    if (not hobbies.containsKey(id)) { Runtime.trap("Hobby does not exist") };
    hobbies.add(id, hobby);
  };

  public shared ({ caller }) func deleteHobby(id : HobbyId) : async () {
    if (not hobbies.containsKey(id)) { Runtime.trap("Hobby does not exist") };
    hobbies.remove(id);
  };

  // Filter hobbies by person
  public query ({ caller }) func getHobbiesByPerson(person : Text) : async [Hobby] {
    hobbies.values().filter(func(hobby) { hobby.person == person }).toArray();
  };

  // ThoughtPosts CRUD
  public shared ({ caller }) func createThoughtPost(id : ThoughtPostId, post : ThoughtPost) : async () {
    if (thoughtPosts.containsKey(id)) { Runtime.trap("ThoughtPost already exists") };
    thoughtPosts.add(id, post);
  };

  public query ({ caller }) func getThoughtPost(id : ThoughtPostId) : async ThoughtPost {
    switch (thoughtPosts.get(id)) {
      case (null) { Runtime.trap("ThoughtPost not found") };
      case (?post) { post };
    };
  };

  public query ({ caller }) func getAllThoughtPosts() : async [ThoughtPost] {
    thoughtPosts.values().toArray().sort();
  };

  public shared ({ caller }) func deleteThoughtPost(id : ThoughtPostId) : async () {
    if (not thoughtPosts.containsKey(id)) { Runtime.trap("ThoughtPost does not exist") };
    thoughtPosts.remove(id);
  };
};
