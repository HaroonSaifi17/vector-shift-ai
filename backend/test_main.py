import unittest

from fastapi import HTTPException
from pydantic import ValidationError

from main import Pipeline, parse_pipeline


class GraphTest(unittest.TestCase):
    def test_graphs(self):
        for pairs, expected in [
            ([], True),
            ([("a", "b")], True),
            ([("a", "a")], False),
            ([("a", "b"), ("b", "a")], False),
        ]:
            graph = Pipeline.model_validate(
                {
                    "nodes": [{"id": "a"}, {"id": "b"}],
                    "edges": [{"source": s, "target": t} for s, t in pairs],
                }
            )
            self.assertEqual(
                parse_pipeline(graph),
                {"num_nodes": 2, "num_edges": len(pairs), "is_dag": expected},
            )

    def test_invalid_graphs(self):
        with self.assertRaises(ValidationError):
            Pipeline.model_validate({"nodes": [{}]})
        for data in [
            {"nodes": [{"id": "a"}] * 2},
            {"edges": [{"source": "a", "target": "b"}]},
        ]:
            with self.assertRaises(HTTPException) as error:
                parse_pipeline(Pipeline.model_validate(data))
            self.assertEqual(error.exception.status_code, 422)
