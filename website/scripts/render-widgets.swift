// The widget pictures of the home page (public/assets/widget-*.webp): the app's
// own SwiftUI views (mobile/targets/widgets) drawn to PNG with example data.
//   cp SharedModel.swift Theme.swift Views.swift of the app next to this file,
//   renamed main.swift, then on a Mac:
//   swiftc *.swift -o render && ./render <public/assets> <output folder>
// Then save them as WebP, 510 px high. The figures are those of the example
// collection on the page (15 cards, 10 Pokémon).
import AppKit
import SwiftUI

let artFolder = CommandLine.arguments[1], output = CommandLine.arguments[2]

func artwork(_ name: String) -> CGImage? {
    let file = URL(fileURLWithPath: "\(artFolder)/card-\(name).webp") as CFURL
    return CGImageSourceCreateWithURL(file, nil).flatMap { CGImageSourceCreateImageAtIndex($0, 0, nil) }
}

/// One widget at its size on an iPhone (a small one is 170 pt square), at 4x.
@MainActor func save<V: View>(_ view: V, width: CGFloat, _ name: String) {
    let palette = Palette.light
    let renderer = ImageRenderer(content: view.frame(width: width, height: 170)
        .background(LinearGradient(colors: [palette.top, palette.bg], startPoint: .top, endPoint: .bottom))
        .environment(\.colorScheme, .light))
    renderer.scale = 4
    let png = NSBitmapImageRep(cgImage: renderer.cgImage!).representation(using: .png, properties: [:])!
    try! png.write(to: URL(fileURLWithPath: "\(output)/\(name).png"))
}

func example(german: Bool) -> WidgetSnapshot {
    WidgetSnapshot(
        language: german ? "de" : "en", hideValues: true,
        totalCards: 15, uniqueCards: 10, pokemonOwned: 10,
        totalValue: nil, change30dPct: nil, change15dPct: nil, history: [], spotlightKind: .recent,
        spotlight: [
            .init(cardId: "magikarp", name: german ? "Karpador" : "Magikarp",
                  setName: german ? "Entwicklungen in Paldea" : "Paldea Evolved", number: "203"),
            .init(cardId: "lugia", name: "Lugia", setName: "Neo Genesis", number: "9"),
            .init(cardId: "charizard", name: german ? "Glurak-ex" : "Charizard ex", setName: "151", number: "199"),
        ],
        goal: .init(name: german ? "Kanto-Living-Dex" : "Kanto Living Dex", current: 9, total: 151))
}

MainActor.assumeIsolated {
    let art = Dictionary(uniqueKeysWithValues: ["magikarp", "lugia", "charizard"].compactMap { name in
        artwork(name).map { (name, $0) }
    })
    for german in [true, false] {
        let data = example(german: german), locale = german ? "de" : "en"
        // The paddings are those of widgets.swift.
        save(CollectionWidgetView(snapshot: data, palette: .light).padding(15), width: 170, "widget-collection-\(locale)")
        save(DexGoalWidgetView(snapshot: data, palette: .light).padding(16), width: 170, "widget-goal-\(locale)")
        save(SpotlightWidgetView(snapshot: data, art: art, date: Date(), palette: .light)
            .padding(EdgeInsets(top: 14, leading: 15, bottom: 12, trailing: 15)), width: 364, "widget-cards-\(locale)")
    }
}
