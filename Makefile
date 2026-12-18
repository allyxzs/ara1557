.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1557 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1557 demo
grafico:
	./bin/ara1557 grafico assets/grafico.svg
serve:
	./bin/ara1557 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1557 grafico /tmp/ara1557-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1557-grafico-check.svg
	./bin/ara1557 demo > /dev/null
	./bin/ara1557 audit exemplo/compliance.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
