import { test } from "node:test";
import assert from "node:assert/strict";
import { barangayDirectory } from "@/data/barangays";
import { destinationsData } from "@/data/destinations";
import { answer } from "./community-guide";

test("each published destination resolves before its barangay", () => {
  for (const place of destinationsData.filter(
    (p) => p.publicationStatus === "PUBLISHED",
  )) {
    assert.deepEqual(answer("Where is " + place.name + "?").destinations, [
      place,
    ]);
  }
  assert.equal(
    answer("Blue Water Cave").destinations?.[0].slug,
    "bluewater-cave",
  );
  assert.equal(
    answer("Mount Tangulang").destinations?.[0].slug,
    "mt-tangulang",
  );
});

test("barangay questions point to the corresponding public profile", () => {
  assert.deepEqual(answer("Browse barangays").barangays, barangayDirectory);
  for (const { name, slug } of barangayDirectory) {
    assert.equal(
      answer("Population of " + name).href,
      "/community#barangay-" + slug,
    );
  }
});

test("distinguishes travel topics and unrelated requests", () => {
  assert.equal(answer("Where can I eat?").href, "/discover-local");
  assert.equal(answer("Where can I visit?").href, "/explore");
  assert.equal(answer("Where is Quezon?").href, "/about");
  assert.equal(answer("Show waterfalls").destinations?.length, 3);
  for (const question of [
    "Weather in Quezon?",
    "Where is Paris?",
    "Quezon City events",
    "Tell me about JavaScript",
  ]) {
    assert.equal(
      answer(question).text,
      "I can help you explore **Quezon, Bukidnon**! My information is focused on this municipality, including its tourist attractions, waterfalls, barangays, local businesses, events, culture, and heritage.\n\nFeel free to ask me anything about Quezon!",
    );
  }
});

test("submissions require a contribution prompt", () => {
  assert.equal(answer("Share an event").topic, "event");
  assert.equal(answer("List my business").topic, "business");
  assert.equal(answer("Share a story").topic, "story");
  assert.equal(answer("Suggest a correction").topic, "correction");
  assert.equal(answer("Events").href, "/events");
});

test("casual greetings and thanks get conversational Bisaya replies", () => {
  for (const text of [
    "hi",
    "Hi!",
    "hello po",
    "Maayong buntag",
    "Kumusta ka?",
  ]) {
    const reply = answer(text);
    assert.equal(reply.lang, "ceb");
    assert.match(reply.text, /ikatabang/);
    assert.equal(reply.href, undefined);
  }
  assert.match(answer("Daghang salamat kaayo!").text, /Walay sapayan/);
  assert.match(answer("Kahibalo ka magbisaya?").text, /Oo/);
  assert.equal(answer("What is Quezon?").href, "/about");
});

test("Bisaya and mixed questions use local information", () => {
  for (const [question, href] of [
    ["Hi, asa ta makalaag?", "/explore"],
    ["Asa lami mokaon?", "/discover-local"],
    ["Naa bay events sa Quezon?", "/events"],
    ["Asa ang mapa?", "/maps"],
    ["Unsay kultura sa Quezon?", "/culture"],
    ["Asa dapit ang Quezon?", "/about"],
  ]) {
    const reply = answer(question);
    assert.equal(reply.lang, "ceb");
    assert.equal(reply.href, href);
  }
  assert.equal(answer("Asa naay busay?").destinations?.length, 3);
  assert.match(answer("Pila ka barangay ang Quezon?").text, /31 ka barangay/);
  assert.match(answer("Pila ka tawo ang nagpuyo sa Butong?").text, /14,630/);
});

test("a short follow-up uses one destination, never invents a fee, and can switch languages", () => {
  const greeting = answer("hi");
  const place = answer("Linabo Falls", greeting);
  assert.match(place.text, /Barangay Linabo/);
  const followUp = answer("Pila ang entrance?", place);
  assert.match(
    followUp.text,
    /Wala pa makumpirma ang entrance fee sa Linabo Falls/,
  );
  assert.equal(answer("What are the opening hours?", followUp).lang, "en");
  assert.equal(
    answer("Pila ang entrance?", answer("Mga busay")).destinations,
    undefined,
  );
});
