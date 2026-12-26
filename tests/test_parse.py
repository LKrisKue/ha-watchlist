"""Reading the sources' answers."""

from __future__ import annotations

import pytest

from custom_components.watchlist import parse

from .conftest import COIN, COIN_CHART, FUND, yahoo


def test_fund_quote() -> None:
    q = parse.yahoo_quote(FUND)
    assert (q["price"], q["currency"], q["change_day"]) == (164.98, "EUR", 0.63)
    assert q["change_1w"] == round((164.98 / 162.5 - 1) * 100, 2)
    assert q["change_1m"] == round((164.98 / 160 - 1) * 100, 2)
    # Against the last close of the old year, not the first of the new one
    assert q["change_ytd"] == round((164.98 / 142 - 1) * 100, 2)
    assert q["change_1y"] == round((164.98 / 141.4 - 1) * 100, 2)
    assert q["dividends"] == pytest.approx(2.216163, abs=1e-5)
    assert q["dividend_yield"] == 1.34


def test_change_of_the_day_without_the_field() -> None:
    assert parse.yahoo_quote(yahoo(regularMarketChangePercent=None))["change_day"] == 0.63


def test_pence_become_pounds() -> None:
    q = parse.yahoo_quote(yahoo(currency="GBp"))
    assert (q["price"], q["currency"]) == (1.6498, "GBP")
    assert q["dividend_yield"] == 1.34
    chart = parse.yahoo_chart(yahoo(currency="GBp"))
    assert (chart["base"], chart["points"][1][1]) == (1.414, 1.42)


def test_young_fund_has_no_year() -> None:
    young = yahoo()
    result = young["chart"]["result"][0]
    result["timestamp"] = result["timestamp"][3:]
    result["indicators"]["quote"][0]["close"] = result["indicators"]["quote"][0]["close"][3:]
    q = parse.yahoo_quote(young)
    assert q["change_1y"] is None
    assert q["change_ytd"] is None


def test_chart_skips_gaps() -> None:
    chart = parse.yahoo_chart(FUND)
    assert len(chart["points"]) == 7
    assert chart["base"] == 141.4
    assert chart["points"][0][1] == 141.6
    assert parse.yahoo_chart(FUND, whole=True)["base"] == 141.6


@pytest.mark.parametrize("answer", [None, {}, {"chart": {"result": None}}, "Throttled", {"chart": {"result": []}}])
def test_unexpected_answers(answer) -> None:
    with pytest.raises(parse.ParseError):
        parse.yahoo_chart(answer)
    with pytest.raises(parse.ParseError):
        parse.coin_chart(answer, "EUR")


def test_coin() -> None:
    q = parse.coin_quotes([COIN, {"id": "dead", "current_price": None}], "EUR")
    assert list(q) == ["bitcoin"]
    assert q["bitcoin"]["change_1y"] == -44.27
    assert q["bitcoin"]["ath_date"] == 1759748262
    assert len(parse.coin_chart(COIN_CHART, "EUR", since=1798200000)["points"]) == 2


def test_euro_listings_first() -> None:
    quotes = [{"symbol": s, "quoteType": k} for s, k in
              (("^IDX", "INDEX"), ("URTH", "ETF"), ("IWDA.AS", "ETF"), ("EUNL.DE", "ETF"))]
    assert [r["ref"] for r in parse.yahoo_search({"quotes": quotes}, euro_first=True)] == ["EUNL.DE", "IWDA.AS", "URTH"]


def test_isin() -> None:
    assert parse.is_isin(" ie00b4l5y983 ")
    assert not parse.is_isin("MSCI World")
