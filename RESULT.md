# Result: Keyword vs Semantic Search

Output of `node eval.js`:

| Query | Keyword rank | Semantic rank |
|---|---|---|
| my redis cache keeps showing old data | 8 | 1 |
| how do I add semantic search to a table I already have | miss | 2 |
| redis or memcached for caching | 1 | 2 |
| why did my query get slower after I added an index | miss | 1 |
| what does ACID actually guarantee | 2 | 1 |
| how do I keep my postgres online while changing the schema | 6 | 3 |
| my background jobs stop after every deploy | miss | 2 |
| how do I let my database accept more writes per second | 4 | 1 |
| sql or nosql for a new product | 1 | 3 |
| why does my redis memory keep climbing | miss | 2 |
| **Summary** | **MRR 0.30 · Recall@10 0.60** | **MRR 0.67 · Recall@10 1.00** |

## Interpretation

Semantic search is the stronger system on both metrics: its MRR is 0.67 against keyword's 0.30, and its Recall@10 is a perfect 1.00 against 0.60, so it not only finds the right post for every query but usually puts it at rank 1 or 2. Keyword search won only two queries, "redis or memcached for caching" and "sql or nosql for a new product", where it ranked the answer first; both are short comparison queries that name the exact technologies, so the words in the query appear directly in the post's title and body. Semantic search won the other eight, and these are mostly problems described in everyday language ("my background jobs stop after every deploy", "why does my redis memory keep climbing") whose answers use different vocabulary, which is exactly where matching on meaning beats matching on words, and all four of keyword's misses fall in this group. A team would still keep keyword search around because it wins on precise, term-heavy queries like product names, so combining the two (hybrid search) can catch the cases where each one is weak.
