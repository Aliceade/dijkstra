function dijkstra(graph, startNode) {
    // 1. Initialize distances and visited set
    const distances = {};
    const visited = new Set();
    
    // Set all distances to Infinity, except startNode which is 0
    // We get all unique keys from the graph to ensure we cover every node
    for (const node in graph) {
        distances[node] = Infinity;
    }
    distances[startNode] = 0;

    // 2. Loop until we have visited all nodes
    while (true) {
        // Step A: Find the unvisited node with the smallest distance
        let shortestDistance = Infinity;
        let currentNode = null;

        for (const node in distances) {
            // If we haven't visited it yet AND it's the closest one so far
            if (!visited.has(node) && distances[node] < shortestDistance) {
                shortestDistance = distances[node];
                currentNode = node;
            }
        }

        // If we didn't find a reachable node, we are done
        // (This happens when all remaining nodes are Infinity or we visited everything)
        if (currentNode === null) {
            break; 
        }

        // Step B: Explore neighbors of the current node
        const neighbors = graph[currentNode]; // e.g., { 'B': 4, 'C': 2 }
        
        for (const neighbor in neighbors) {
            const weight = neighbors[neighbor];
            const distanceToNeighbor = distances[currentNode] + weight;

            // Step C: Relaxation (If we found a shorter path, update it)
            if (distanceToNeighbor < distances[neighbor]) {
                distances[neighbor] = distanceToNeighbor;
            }
        }

        // Step D: Mark current node as visited so we don't process it again
        visited.add(currentNode);
    }

    return distances;
}

// ==========================================
// TEST CASE (From your instructions)
// ==========================================

const graph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'A': 4, 'C': 5, 'D': 10 },
    'C': { 'A': 2, 'B': 5, 'D': 3 },
    'D': { 'B': 10, 'C': 3 }
};

console.log("--- Shortest Paths from 'A' ---");
const result = dijkstra(graph, 'A');
console.log(result);

// Expected Output:
// {
//    'A': 0,
//    'B': 4,
//    'C': 2,
//    'D': 5
// }