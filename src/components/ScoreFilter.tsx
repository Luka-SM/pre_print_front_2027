
import type { IconType } from "react-icons";

interface AreaProps {
    icon: IconType,
    bgColor: string,
    textColor: string,
    area: string,
    text: string,
}

interface ScoreFilterProps {
    areasList: AreaProps[],
    selectedArea: string,
    onSelectArea: (area: string) => void,
}

export default function ScoreFilter({
    areasList,
    selectedArea,
    onSelectArea
}: ScoreFilterProps) {

    return (
        <main className="bg-[#F8F9FB] w-full flex justify-between pt-4 border-b border-gray-300">

            {areasList.map((area) => {
                const Icon = area.icon;

                const isSelected = selectedArea === area.area;

                return (
                    <section
                        key={area.area}
                        onClick={() => onSelectArea(area.area)}
                        className={`
                            flex flex-1 gap-2 justify-center items-center
                            py-4 px-4 text-lg cursor-pointer transition-all
                            ${isSelected
                                ? "border-b-2 border-blue-600 bg-blue-50"
                                : "hover:bg-blue-100"
                            }
                        `}
                    >
                        <Icon style={{ color: area.textColor }} />

                        <h1 className={`text-gray-500 ${isSelected ? "font-semibold" : ""}`}>
                            {area.area}
                        </h1>
                    </section>
                );
            })}

        </main>
    );
}
