import React, { useState } from 'react';
import S from './style';
import { Link } from 'react-router-dom';

const ResultSupplement = () => {
  const [addedIds, setAddedIds] = useState([]);

  const toggleCart = (id) => {
    setAddedIds((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  return (
    <S.Wrap className="innertop innerbottom">
      <S.WrapInner className="container">
        <S.Header>
          <h1>영양제 레시피</h1>
          <p>증상에 맞는 영양제 조합을 추천해요.</p>

          <S.Tab className="m60">
            <Link to="/search/result">약</Link>
            <button className="on">영양제</button>
          </S.Tab>
        </S.Header>

        <S.SupplementList>
          {/* {SUPPLEMENT_RECIPE.map((item) => {
            const isAdded = addedIds.includes(item.id);

            return (
              <S.SupplementCard key={item.id}>
                <S.Top>
                  <S.Thumb>
                    <img src={item.image} alt={item.name} />
                    <S.CartIcon
                      $added={isAdded}
                      onClick={() => toggleCart(item.id)}
                    />
                  </S.Thumb>

                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </div>
                </S.Top>
              </S.SupplementCard>
            );
          })} */}
        </S.SupplementList>
      </S.WrapInner>
    </S.Wrap>
  );
};

export default ResultSupplement;