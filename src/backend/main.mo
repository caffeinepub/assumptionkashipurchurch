import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";
import AccessControl "authorization/access-control";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // ─── Types ────────────────────────────────────────────────────────────────

  public type HeroContent = {
    churchName : Text;
    subtitle : Text;
    welcomeText : Text;
    primaryButton : Text;
    secondaryButton : Text;
  };

  public type ServiceTime = {
    id : Nat;
    day : Text;
    time : Text;
    serviceName : Text;
    icon : Text;
  };

  public type ChurchEvent = {
    id : Nat;
    month : Text;
    day : Text;
    title : Text;
    timeDesc : Text;
  };

  public type Sermon = {
    id : Nat;
    title : Text;
    pastor : Text;
    series : Text;
    date : Text;
  };

  public type ChurchInfo = {
    addressLine1 : Text;
    addressLine2 : Text;
    phone : Text;
    email : Text;
    aboutText : Text;
  };

  // ─── State ────────────────────────────────────────────────────────────────

  var heroContent : HeroContent = {
    churchName = "Assumptionkashipur Church";
    subtitle = "A place of faith, community, and love — where everyone belongs.";
    welcomeText = "Welcome Home To";
    primaryButton = "Join Us this Sunday";
    secondaryButton = "Watch Sermons";
  };

  let serviceTimes = Map.empty<Nat, ServiceTime>();
  var nextServiceId = 0;

  let events = Map.empty<Nat, ChurchEvent>();
  var nextEventId = 0;

  let sermons = Map.empty<Nat, Sermon>();
  var nextSermonId = 0;

  var churchInfo : ChurchInfo = {
    addressLine1 = "248 Maple Grove Avenue";
    addressLine2 = "Springfield, IL 62701";
    phone = "(217) 555-0182";
    email = "hello@assumptionkashipur.church";
    aboutText = "For over 40 years, Assumptionkashipur Church has been a beacon of hope in our city. We believe in the transforming power of God's grace — welcoming people of every background into a vibrant, loving family of faith. Our mission is simple: Know God. Find Community. Make a Difference.";
  };

  var initialized = false;

  // ─── Seed defaults ────────────────────────────────────────────────────────

  func seedDefaults() {
    if (initialized) return;
    initialized := true;

    let defaultServices : [(Text, Text, Text, Text)] = [
      ("Sunday", "9:00 AM", "Traditional Service", "✝"),
      ("Sunday", "11:00 AM", "Contemporary Service", "🎵"),
      ("Wednesday", "7:00 PM", "Bible Study", "📖"),
      ("Friday", "6:30 PM", "Youth Night", "⚡"),
    ];
    for ((day, time, serviceName, icon) in defaultServices.vals()) {
      let id = nextServiceId;
      nextServiceId += 1;
      serviceTimes.add(id, { id; day; time; serviceName; icon });
    };

    let defaultEvents : [(Text, Text, Text, Text)] = [
      ("APR", "6", "Easter Sunday Celebration", "9 AM & 11 AM"),
      ("APR", "18", "Community Outreach Day", "10 AM – 2 PM"),
      ("MAY", "3", "Women's Retreat Weekend", "Fri – Sun"),
    ];
    for ((month, day, title, timeDesc) in defaultEvents.vals()) {
      let id = nextEventId;
      nextEventId += 1;
      events.add(id, { id; month; day; title; timeDesc });
    };

    let defaultSermons : [(Text, Text, Text, Text)] = [
      ("Walking in the Light", "Pastor James Whitfield", "Living Letters Series", "March 23, 2026"),
      ("The God Who Restores", "Pastor Sarah Chen", "Psalms of Hope", "March 16, 2026"),
    ];
    for ((title, pastor, series, date) in defaultSermons.vals()) {
      let id = nextSermonId;
      nextSermonId += 1;
      sermons.add(id, { id; title; pastor; series; date });
    };
  };

  // Seed on actor creation
  seedDefaults();

  // ─── User Profiles ────────────────────────────────────────────────────────

  public type UserProfile = { name : Text };
  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func initialize(adminToken : Text, userProvidedToken : Text) : async () {
    AccessControl.initialize(accessControlState, caller, adminToken, userProvidedToken);
  };

  public shared ({ caller }) func assignRole(user : Principal, role : AccessControl.UserRole) : async () {
    AccessControl.assignRole(accessControlState, caller, user, role);
  };

  public query ({ caller }) func getMyRole() : async AccessControl.UserRole {
    AccessControl.getUserRole(accessControlState, caller);
  };

  // ─── Photo Gallery ────────────────────────────────────────────────────────

  type Photo = { id : Nat; title : Text; blob : Storage.ExternalBlob };
  let photos = Map.empty<Nat, Photo>();
  var nextPhotoId = 0;

  public query func getPhotosCount() : async Nat { photos.size() };
  public query func getAllPhotos() : async [Photo] { photos.values().toArray() };

  public shared ({ caller }) func addPhoto(title : Text, blob : Storage.ExternalBlob) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add a photo");
    };
    let photoId = nextPhotoId;
    nextPhotoId += 1;
    photos.add(photoId, { id = photoId; title; blob });
    photoId;
  };

  public shared ({ caller }) func deletePhoto(photoId : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete a photo");
    };
    photos.remove(photoId);
  };

  public query func searchPhotosByTitle(search : Text) : async [Photo] {
    photos.values().filter(func(p) { p.title.contains(#text search) }).toArray();
  };

  public query func getPhoto(photoId : Nat) : async ?Photo { photos.get(photoId) };

  // ─── Hero Content ─────────────────────────────────────────────────────────

  public query func getHeroContent() : async HeroContent { heroContent };

  public shared ({ caller }) func updateHeroContent(content : HeroContent) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    heroContent := content;
  };

  // ─── Service Times ────────────────────────────────────────────────────────

  public query func getAllServiceTimes() : async [ServiceTime] {
    serviceTimes.values().toArray();
  };

  public shared ({ caller }) func addServiceTime(day : Text, time : Text, serviceName : Text, icon : Text) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized");
    let id = nextServiceId;
    nextServiceId += 1;
    serviceTimes.add(id, { id; day; time; serviceName; icon });
    id;
  };

  public shared ({ caller }) func updateServiceTime(item : ServiceTime) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized");
    serviceTimes.add(item.id, item);
  };

  public shared ({ caller }) func deleteServiceTime(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized");
    serviceTimes.remove(id);
  };

  // ─── Events ───────────────────────────────────────────────────────────────

  public query func getAllEvents() : async [ChurchEvent] {
    events.values().toArray();
  };

  public shared ({ caller }) func addEvent(month : Text, day : Text, title : Text, timeDesc : Text) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized");
    let id = nextEventId;
    nextEventId += 1;
    events.add(id, { id; month; day; title; timeDesc });
    id;
  };

  public shared ({ caller }) func updateEvent(item : ChurchEvent) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized");
    events.add(item.id, item);
  };

  public shared ({ caller }) func deleteEvent(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized");
    events.remove(id);
  };

  // ─── Sermons ──────────────────────────────────────────────────────────────

  public query func getAllSermons() : async [Sermon] {
    sermons.values().toArray();
  };

  public shared ({ caller }) func addSermon(title : Text, pastor : Text, series : Text, date : Text) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized");
    let id = nextSermonId;
    nextSermonId += 1;
    sermons.add(id, { id; title; pastor; series; date });
    id;
  };

  public shared ({ caller }) func updateSermon(item : Sermon) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized");
    sermons.add(item.id, item);
  };

  public shared ({ caller }) func deleteSermon(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized");
    sermons.remove(id);
  };

  // ─── Church Info ──────────────────────────────────────────────────────────

  public query func getChurchInfo() : async ChurchInfo { churchInfo };

  public shared ({ caller }) func updateChurchInfo(info : ChurchInfo) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized");
    churchInfo := info;
  };
};
