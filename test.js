// Quick test — call cvrapi.dk directly
const USER_AGENT = "mcp-danish-cvr/0.1.0 (github.com/robobobby/mcp-danish-cvr)";

async function test() {
  // Test 1: Search by name
  console.log("=== Test 1: Search by name (Novo Nordisk) ===");
  const res1 = await fetch(`https://cvrapi.dk/api?search=Novo+Nordisk&country=dk&version=6&format=json`, {
    headers: { "User-Agent": USER_AGENT },
  });
  const data1 = await res1.json();
  console.log(JSON.stringify(data1, null, 2).slice(0, 1000));

  // Test 2: Search by CVR number (HverdagsAI)
  console.log("\n=== Test 2: Search by CVR (44251434 - HverdagsAI) ===");
  const res2 = await fetch(`https://cvrapi.dk/api?vat=44251434&country=dk&version=6&format=json`, {
    headers: { "User-Agent": USER_AGENT },
  });
  const data2 = await res2.json();
  console.log(JSON.stringify(data2, null, 2).slice(0, 1000));
}

test().catch(console.error);
