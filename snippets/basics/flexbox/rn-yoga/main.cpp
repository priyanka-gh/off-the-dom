// Lays out the cases from cases.mjs with the Yoga source shipped inside
// React Native, configured the way React Native's renderer configures it:
// no web defaults, and every errata bit on (YGErrataAll, the default in
// YogaLayoutableShadowNode.cpp). Reads the cases on stdin in a line format
// written by to-lines.mjs, prints boxes in page coordinates.
#include <yoga/Yoga.h>
#include <cstdio>
#include <iostream>
#include <map>
#include <sstream>
#include <string>
#include <vector>

struct Item { std::string id; YGNodeRef node; };

int main() {
  YGConfigRef config = YGConfigNew();
  YGConfigSetErrata(config, YGErrataAll);
  YGConfigSetPointScaleFactor(config, 1.0f);

  std::string line;
  std::vector<Item> items;
  while (std::getline(std::cin, line)) {
    std::istringstream in(line);
    std::string kind;
    in >> kind;
    if (kind == "case") {
      std::string rest;
      std::getline(in, rest);
      std::printf("== %s\n", rest.c_str() + 1);
      items.clear();
    } else if (kind == "node") {
      int parent; std::string id;
      in >> parent >> id;
      YGNodeRef n = YGNodeNewWithConfig(config);
      std::string kv;
      while (in >> kv) {
        auto eq = kv.find('=');
        std::string k = kv.substr(0, eq), v = kv.substr(eq + 1);
        float f = std::strtof(v.c_str(), nullptr);
        if (k == "width") YGNodeStyleSetWidth(n, f);
        else if (k == "height") YGNodeStyleSetHeight(n, f);
        else if (k == "flex") YGNodeStyleSetFlex(n, f);
        else if (k == "flexShrink") YGNodeStyleSetFlexShrink(n, f);
        else if (k == "padding") YGNodeStyleSetPadding(n, YGEdgeAll, f);
        else if (k == "borderWidth") YGNodeStyleSetBorder(n, YGEdgeAll, f);
        else if (k == "marginTop") YGNodeStyleSetMargin(n, YGEdgeTop, f);
        else if (k == "marginLeft") YGNodeStyleSetMargin(n, YGEdgeLeft, f);
        else if (k == "top") YGNodeStyleSetPosition(n, YGEdgeTop, f);
        else if (k == "left") YGNodeStyleSetPosition(n, YGEdgeLeft, f);
        else if (k == "flexDirection") YGNodeStyleSetFlexDirection(n, v == "row" ? YGFlexDirectionRow : YGFlexDirectionColumn);
        else if (k == "position") YGNodeStyleSetPositionType(n, v == "absolute" ? YGPositionTypeAbsolute : YGPositionTypeRelative);
        else { std::fprintf(stderr, "unknown style %s\n", k.c_str()); return 1; }
      }
      if (parent >= 0) {
        YGNodeRef p = items[parent].node;
        YGNodeInsertChild(p, n, YGNodeGetChildCount(p));
      }
      items.push_back({id, n});
    } else if (kind == "end") {
      YGNodeRef root = items[0].node;
      YGNodeCalculateLayout(root, YGUndefined, YGUndefined, YGDirectionLTR);
      std::printf("native (react-native's yoga, errata all)\n");
      for (auto& it : items) {
        if (it.id == "-") continue;
        float x = 0, y = 0;
        for (YGNodeRef n = it.node; n; n = YGNodeGetOwner(n)) {
          x += YGNodeLayoutGetLeft(n);
          y += YGNodeLayoutGetTop(n);
        }
        std::printf("  %-6s x=%4g y=%4g w=%4g h=%4g\n", it.id.c_str(), x, y, YGNodeLayoutGetWidth(it.node), YGNodeLayoutGetHeight(it.node));
      }
      std::printf("\n");
      YGNodeFreeRecursive(root);
    }
  }
  YGConfigFree(config);
}
